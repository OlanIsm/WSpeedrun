import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 'run-uuid-here' })
  @IsString()
  @IsNotEmpty({ message: 'Run ID must be filled' })
  run_id: string;

  @ApiProperty({ example: 'user-uuid-here' })
  @IsString()
  @IsNotEmpty({ message: 'User ID must be filled' })
  user_id: string;

  @ApiProperty({ example: 'Amazing run!' })
  @IsString()
  @IsNotEmpty({ message: 'Comment must be filled' })
  comment: string;
}
