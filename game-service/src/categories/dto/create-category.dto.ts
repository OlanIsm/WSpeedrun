import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'game-uuid-here' })
  @IsString()
  @IsNotEmpty({ message: 'Game ID must be filled' })
  game_id: string;

  @ApiProperty({ example: 'Any%' })
  @IsString()
  @IsNotEmpty({ message: 'Run category name must be filled' })
  run_category_name: string;
}
