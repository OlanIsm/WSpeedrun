import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, UseGuards,
} from '@nestjs/common';
import {
  ApiTags, ApiOperation, ApiResponse, ApiBearerAuth,
} from '@nestjs/swagger';
import { GamesService } from './games.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Games')
@Controller()
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get('games')
  @ApiOperation({ summary: 'Get list of all games' })
  @ApiResponse({ status: 200, description: 'Returns all games' })
  findAll() {
    return this.gamesService.findAll();
  }

  @Get('games/:id')
  @ApiOperation({ summary: 'Get game details with run categories' })
  @ApiResponse({ status: 200, description: 'Returns game detail' })
  @ApiResponse({ status: 404, description: 'Game not found' })
  findOne(@Param('id') id: string) {
    return this.gamesService.findOne(id);
  }

  @Post('admin/games')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: '[ADMIN] Create a new game' })
  @ApiResponse({ status: 201, description: 'Game created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  create(@Body() dto: CreateGameDto) {
    return this.gamesService.create(dto);
  }

  @Patch('admin/games/:id/update')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: '[ADMIN] Update game details' })
  update(@Param('id') id: string, @Body() dto: UpdateGameDto) {
    return this.gamesService.update(id, dto);
  }

  @Delete('admin/games/:id/delete')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: '[ADMIN] Delete a game' })
  remove(@Param('id') id: string) {
    return this.gamesService.remove(id);
  }
}
