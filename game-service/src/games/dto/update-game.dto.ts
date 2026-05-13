import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateGameDto {
  @ApiPropertyOptional({ example: 'Super Mario 64' })
  @IsString()
  @IsOptional()
  game_name?: string;

  @ApiPropertyOptional({ example: 'Updated description' })
  @IsString()
  @IsOptional()
  description?: string;
}
