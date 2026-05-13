import { Module } from '@nestjs/common';
import { RunsModule } from './runs/runs.module';
import { CommentsModule } from './comments/comments.module';
import { AdminRunsModule } from './admin/admin-runs.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, RunsModule, CommentsModule, AdminRunsModule],
})
export class AppModule {}
