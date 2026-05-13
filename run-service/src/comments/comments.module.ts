import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';
import { JwtStrategy } from '../jwt.strategy';
import { Reflector } from '@nestjs/core';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'wspeedrun_secret_key',
    }),
  ],
  controllers: [CommentsController],
  providers: [CommentsService, JwtStrategy, Reflector],
})
export class CommentsModule {}
