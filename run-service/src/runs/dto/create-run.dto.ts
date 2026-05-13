import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateRunDto {
  @ApiProperty({ example: 'category-uuid-here' })
  @IsString()
  @IsNotEmpty({ message: 'Run category ID must be filled' })
  run_category_id: string;

  @ApiProperty({ example: 'https://www.youtube.com/watch?v=example' })
  @IsString()
  @IsNotEmpty({ message: 'VOD URL must be filled' })
  vod_url: string;

  @ApiProperty({ example: 3720, description: 'Run duration in seconds' })
  @Type(() => Number)
  @IsNumber({}, { message: 'Run duration must be a number' })
  @IsPositive()
  run_duration: number;
}
