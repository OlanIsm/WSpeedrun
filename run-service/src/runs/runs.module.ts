import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { RunsController } from './runs.controller';
import { RunsService } from './runs.service';
import { JwtStrategy } from '../jwt.strategy';
import { Reflector } from '@nestjs/core';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'wspeedrun_secret_key',
    }),
  ],
  controllers: [RunsController],
  providers: [RunsService, JwtStrategy, Reflector],
})
export class RunsModule {}
