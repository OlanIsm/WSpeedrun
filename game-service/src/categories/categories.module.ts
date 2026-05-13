import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';
import { JwtStrategy } from '../jwt.strategy';
import { Reflector } from '@nestjs/core';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'wspeedrun_secret_key',
    }),
  ],
  controllers: [CategoriesController],
  providers: [CategoriesService, JwtStrategy, Reflector],
})
export class CategoriesModule {}
