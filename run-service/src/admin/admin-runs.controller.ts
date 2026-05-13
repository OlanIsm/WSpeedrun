import { Controller, Get, Post, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AdminRunsService } from './admin-runs.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Admin - Runs')
@Controller('admin/runs')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@ApiBearerAuth()
export class AdminRunsController {
  constructor(private readonly adminRunsService: AdminRunsService) {}

  @Get(':status')
  @ApiOperation({ summary: '[ADMIN] Get all runs filtered by status (PENDING/ACCEPTED/REJECTED)' })
  @ApiResponse({ status: 200, description: 'Returns filtered runs' })
  findByStatus(@Param('status') status: string) {
    return this.adminRunsService.findByStatus(status);
  }

  @Post(':id/accept')
  @ApiOperation({ summary: '[ADMIN] Accept a run entry' })
  @ApiResponse({ status: 200, description: 'Run accepted successfully' })
  @ApiResponse({ status: 404, description: 'Run not found' })
  acceptRun(@Param('id') id: string) {
    return this.adminRunsService.acceptRun(id);
  }

  @Post(':id/reject')
  @ApiOperation({ summary: '[ADMIN] Reject a run entry' })
  @ApiResponse({ status: 200, description: 'Run rejected successfully' })
  @ApiResponse({ status: 404, description: 'Run not found' })
  rejectRun(@Param('id') id: string) {
    return this.adminRunsService.rejectRun(id);
  }
}
