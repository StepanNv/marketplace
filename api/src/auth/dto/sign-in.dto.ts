import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class SignInDto {
  @IsEmail()
  email: string;

  @ApiProperty({ format: 'password', writeOnly: true, minLength: 1 })
  @IsString()
  @IsNotEmpty()
  password: string;
}
