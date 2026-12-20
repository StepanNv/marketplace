import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class SignUpDto {
  @IsEmail()
  email: string;

  @ApiProperty({ format: 'password', writeOnly: true })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string;

  @ApiProperty({ minLength: 1 })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ minLength: 1 })
  @IsString()
  @IsNotEmpty()
  lastName: string;
}
