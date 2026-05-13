import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { AdminRunsController } from './admin-runs.controller';
import { AdminRunsService } from './admin-runs.service';
import { JwtStrategy } from '../jwt.strategy';
import { Reflector } from '@nestjs/core';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'wspeedrun_secret_key',
    }),
  ],
  controllers: [AdminRunsController],
  providers: [AdminRunsService, JwtStrategy, Reflector],
})
export class AdminRunsModule {}
