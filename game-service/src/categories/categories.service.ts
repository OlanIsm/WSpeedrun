import {
  Injectable, NotFoundException, BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(categoryId: string) {
    const category = await this.prisma.run_categories.findUnique({
      where: { run_category_id: categoryId },
      include: {
        game: {
          select: { game_id: true, game_name: true },
        },
      },
    });
    if (!category) throw new NotFoundException('Run category not found');
    return category;
  }

  async create(dto: CreateCategoryDto) {
    // Validate game_id exists
    const game = await this.prisma.games.findUnique({
      where: { game_id: dto.game_id },
    });
    if (!game) throw new BadRequestException('Game ID does not exist');

    await this.prisma.run_categories.create({
      data: {
        run_category_id: uuidv4(),
        game_id: dto.game_id,
        run_category_name: dto.run_category_name,
      },
    });
    return { message: 'Run category created successfully' };
  }

  async update(categoryId: string, dto: UpdateCategoryDto) {
    const category = await this.prisma.run_categories.findUnique({
      where: { run_category_id: categoryId },
    });
    if (!category) throw new NotFoundException('Run category not found');

    await this.prisma.run_categories.update({
      where: { run_category_id: categoryId },
      data: dto,
    });
    return { message: 'Run category updated successfully' };
  }

  async remove(categoryId: string) {
    const category = await this.prisma.run_categories.findUnique({
      where: { run_category_id: categoryId },
    });
    if (!category) throw new NotFoundException('Run category not found');

    await this.prisma.run_categories.delete({
      where: { run_category_id: categoryId },
    });
    return { message: 'Run category deleted successfully' };
  }
}
