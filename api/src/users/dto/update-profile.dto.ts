import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, ValidateIf } from 'class-validator';
import { Trim } from '../../common/decorators/trim.decorator.js';

export class UpdateProfileDto {
  @ApiPropertyOptional({ minLength: 1 })
  @ValidateIf((_, value) => value !== undefined)
  @Trim()
  @IsString()
  @IsNotEmpty({ message: 'firstName must not be blank' })
  firstName?: string;

  @ApiPropertyOptional({ minLength: 1 })
  @ValidateIf((_, value) => value !== undefined)
  @Trim()
  @IsString()
  @IsNotEmpty({ message: 'lastName must not be blank' })
  lastName?: string;
}
