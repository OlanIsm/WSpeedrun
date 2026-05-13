import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { GamesController } from './games.controller';
import { GamesService } from './games.service';
import { JwtStrategy } from '../jwt.strategy';
import { Reflector } from '@nestjs/core';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'wspeedrun_secret_key',
    }),
  ],
  controllers: [GamesController],
  providers: [GamesService, JwtStrategy, Reflector],
})
export class GamesModule {}
