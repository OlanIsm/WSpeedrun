import {
  Injectable, NotFoundException, BadRequestException, ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CommentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCommentDto, requesterId: string) {
    // Validate run_id exists
    const run = await this.prisma.runs.findUnique({
      where: { run_id: dto.run_id },
    });
    if (!run) throw new BadRequestException('Run ID does not exist');

    // Validate user_id matches authenticated user
    if (dto.user_id !== requesterId) {
      throw new ForbiddenException('User ID does not match authenticated user');
    }

    // Validate user exists via Auth Service
    const authServiceUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:3000';
    const userResp = await fetch(`${authServiceUrl}/users/${dto.user_id}/profile`);
    if (!userResp.ok) throw new BadRequestException('User ID does not exist');

    await this.prisma.comments.create({
      data: {
        comment_id: uuidv4(),
        run_id: dto.run_id,
        user_id: dto.user_id,
        comment: dto.comment,
        created_at: new Date(),
      },
    });

    return { message: 'Comment created successfully' };
  }

  async remove(commentId: string, requesterId: string) {
    const comment = await this.prisma.comments.findUnique({
      where: { comment_id: commentId },
    });
    if (!comment) throw new NotFoundException('Comment not found');

    if (comment.user_id !== requesterId) {
      throw new ForbiddenException('You can only delete your own comments');
    }

    await this.prisma.comments.delete({ where: { comment_id: commentId } });
    return { message: 'Comment deleted successfully' };
  }
}
