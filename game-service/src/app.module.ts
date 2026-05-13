import { Module } from '@nestjs/common';
import { GamesModule } from './games/games.module';
import { CategoriesModule } from './categories/categories.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, GamesModule, CategoriesModule],
})
export class AppModule {}
