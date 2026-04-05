/**
 * Data Transfer Object for prompt improvement request
 */

import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class ImprovePromptDto {
  @IsString()
  @IsNotEmpty({ message: 'Prompt cannot be empty' })
  @MinLength(10, { message: 'Prompt must be at least 10 characters long' })
  @MaxLength(5000, { message: 'Prompt must not exceed 5000 characters' })
  prompt: string;
}
