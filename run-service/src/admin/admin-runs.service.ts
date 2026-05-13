import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminRunsService {
  constructor(private readonly prisma: PrismaService) {}

  async findByStatus(status: string) {
    const validStatuses = ['PENDING', 'ACCEPTED', 'REJECTED'];
    if (!validStatuses.includes(status.toUpperCase())) {
      throw new BadRequestException(`Status must be one of: ${validStatuses.join(', ')}`);
    }

    const runs = await this.prisma.runs.findMany({
      where: { status: status.toUpperCase() },
      orderBy: { submitted_at: 'desc' },
    });

    return runs.map((r) => ({
      ...r,
      run_duration: Number(r.run_duration),
    }));
  }

  async acceptRun(runId: string) {
    const run = await this.prisma.runs.findUnique({ where: { run_id: runId } });
    if (!run) throw new NotFoundException('Run not found');

    await this.prisma.runs.update({
      where: { run_id: runId },
      data: { status: 'ACCEPTED', verified_at: new Date() },
    });

    return { message: 'Run accepted successfully' };
  }

  async rejectRun(runId: string) {
    const run = await this.prisma.runs.findUnique({ where: { run_id: runId } });
    if (!run) throw new NotFoundException('Run not found');

    await this.prisma.runs.update({
      where: { run_id: runId },
      data: { status: 'REJECTED', verified_at: new Date() },
    });

    return { message: 'Run rejected successfully' };
  }
}
