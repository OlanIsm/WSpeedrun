import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class GamesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.games.findMany({
      select: {
        game_id: true,
        game_name: true,
        description: true,
      },
    });
  }

  async findOne(gameId: string) {
    const game = await this.prisma.games.findUnique({
      where: { game_id: gameId },
      include: {
        run_categories: {
          select: {
            run_category_id: true,
            run_category_name: true,
          },
        },
      },
    });

    if (!game) {
      throw new NotFoundException('Game not found');
    }

    return game;
  }

  async create(dto: CreateGameDto) {
    await this.prisma.games.create({
      data: {
        game_id: uuidv4(),
        game_name: dto.game_name,
        description: dto.description,
      },
    });
    return { message: 'Game created successfully' };
  }

  async update(gameId: string, dto: UpdateGameDto) {
    const game = await this.prisma.games.findUnique({
      where: { game_id: gameId },
    });
    if (!game) throw new NotFoundException('Game not found');

    await this.prisma.games.update({
      where: { game_id: gameId },
      data: dto,
    });
    return { message: 'Game updated successfully' };
  }

  async remove(gameId: string) {
    const game = await this.prisma.games.findUnique({
      where: { game_id: gameId },
    });
    if (!game) throw new NotFoundException('Game not found');

    await this.prisma.games.delete({ where: { game_id: gameId } });
    return { message: 'Game deleted successfully' };
  }
}
