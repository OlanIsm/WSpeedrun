import {
  Controller, Get, Post, Param, Body, UseGuards, Request,
} from '@nestjs/common';
import {
  ApiTags, ApiOperation, ApiResponse, ApiBearerAuth,
} from '@nestjs/swagger';
import { RunsService } from './runs.service';
import { CreateRunDto } from './dto/create-run.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Runs')
@Controller()
export class RunsController {
  constructor(private readonly runsService: RunsService) {}

  @Get('runs/:id/category')
  @ApiOperation({ summary: 'Get leaderboard - all ACCEPTED runs by category (sorted by duration)' })
  @ApiResponse({ status: 200, description: 'Returns accepted runs for the category' })
  findByCategory(@Param('id') id: string) {
    return this.runsService.findByCategory(id);
  }

  @Get('runs/:id/user')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all runs by user (own runs: all, others: accepted only)' })
  findByUser(@Param('id') id: string, @CurrentUser() user: any) {
    return this.runsService.findByUser(id, user.user_id);
  }

  @Get('runs/:id')
  @ApiOperation({ summary: 'Get run details including comments and runner info' })
  @ApiResponse({ status: 200, description: 'Returns run detail' })
  @ApiResponse({ status: 404, description: 'Run not found' })
  findOne(@Param('id') id: string) {
    return this.runsService.findOne(id);
  }

  @Post('runs')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Submit a new speedrun entry' })
  @ApiResponse({ status: 201, description: 'Run submitted successfully' })
  create(@Body() dto: CreateRunDto, @CurrentUser() user: any) {
    return this.runsService.create(dto, user.user_id);
  }
}
