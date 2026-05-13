import {
  Injectable, NotFoundException, BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRunDto } from './dto/create-run.dto';
import { v4 as uuidv4 } from 'uuid';

function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours} Hour(s) ${minutes} Minute(s) ${seconds} Second(s)`;
}

@Injectable()
export class RunsService {
  constructor(private readonly prisma: PrismaService) {}

  async findByCategory(categoryId: string) {
    // Validate category exists via Game Service
    const gameServiceUrl = process.env.GAME_SERVICE_URL || 'http://localhost:3001';
    const response = await fetch(`${gameServiceUrl}/categories/${categoryId}`);
    if (!response.ok) {
      throw new BadRequestException('Run category not found');
    }
    const categoryData: any = await response.json();

    const runs = await this.prisma.runs.findMany({
      where: {
        run_category_id: categoryId,
        status: 'ACCEPTED',
      },
      orderBy: { run_duration: 'asc' },
    });

    // Fetch runner info from Auth Service
    const authServiceUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:3000';
    const enriched = await Promise.all(
      runs.map(async (run) => {
        let runnerInfo = null;
        try {
          const userResp = await fetch(`${authServiceUrl}/users/${run.user_id}/profile`);
          if (userResp.ok) runnerInfo = await userResp.json();
        } catch (_) {}

        return {
          run_id: run.run_id,
          runner: runnerInfo,
          game: { game_id: categoryData.game?.game_id, game_name: categoryData.game?.game_name },
          run_category_name: categoryData.run_category_name,
          run_duration_formatted: formatDuration(Number(run.run_duration)),
          vod_url: run.vod_url,
          submitted_at: run.submitted_at,
        };
      }),
    );

    return enriched;
  }

  async findByUser(userId: string, requesterId: string) {
    const whereClause: any = { user_id: userId };
    // If requester is not the same user, only show ACCEPTED runs
    if (requesterId !== userId) {
      whereClause.status = 'ACCEPTED';
    }

    const runs = await this.prisma.runs.findMany({
      where: whereClause,
      orderBy: { submitted_at: 'desc' },
    });

    return runs.map((r) => ({
      ...r,
      run_duration: Number(r.run_duration),
    }));
  }

  async findOne(runId: string) {
    const run = await this.prisma.runs.findUnique({
      where: { run_id: runId },
      include: { comments: true },
    });
    if (!run) throw new NotFoundException('Run not found');

    // Fetch category + game info
    const gameServiceUrl = process.env.GAME_SERVICE_URL || 'http://localhost:3001';
    let categoryData: any = null;
    try {
      const resp = await fetch(`${gameServiceUrl}/categories/${run.run_category_id}`);
      if (resp.ok) categoryData = await resp.json();
    } catch (_) {}

    // Fetch runner info
    const authServiceUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:3000';
    let runnerInfo: any = null;
    try {
      const resp = await fetch(`${authServiceUrl}/users/${run.user_id}/profile`);
      if (resp.ok) runnerInfo = await resp.json();
    } catch (_) {}

    return {
      run_id: run.run_id,
      status: run.status,
      vod_url: run.vod_url,
      run_duration: Number(run.run_duration),
      submitted_at: run.submitted_at,
      verified_at: run.verified_at,
      runner: runnerInfo,
      run_category_name: categoryData?.run_category_name,
      game: categoryData?.game,
      comments: run.comments,
    };
  }

  async create(dto: CreateRunDto, userId: string) {
    // Validate category exists
    const gameServiceUrl = process.env.GAME_SERVICE_URL || 'http://localhost:3001';
    const response = await fetch(`${gameServiceUrl}/categories/${dto.run_category_id}`);
    if (!response.ok) {
      throw new BadRequestException('Run category ID does not exist');
    }

    await this.prisma.runs.create({
      data: {
        run_id: uuidv4(),
        run_category_id: dto.run_category_id,
        user_id: userId,
        vod_url: dto.vod_url,
        run_duration: BigInt(dto.run_duration),
        status: 'PENDING',
        submitted_at: new Date(),
      },
    });

    return { message: 'Run submitted successfully' };
  }
}
