import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateGameDto {
  @ApiProperty({ example: 'Super Mario 64' })
  @IsString()
  @IsNotEmpty({ message: 'Game name must be filled' })
  game_name: string;

  @ApiProperty({ example: 'Classic 3D platformer by Nintendo' })
  @IsString()
  @IsNotEmpty({ message: 'Game description must be filled' })
  description: string;
}
