import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDecimal,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';
import { Trim } from '../../common/decorators/trim.decorator.js';
import {
  PRODUCT_MAX_PRICE,
  PRODUCT_MIN_PRICE,
} from '../consts/products.constants.js';

export class UpdateProductDto {
  @ApiPropertyOptional({ minLength: 1 })
  @ValidateIf((_, value) => value !== undefined)
  @Trim()
  @IsString()
  @IsNotEmpty({ message: 'name must not be blank' })
  name?: string;

  @ApiPropertyOptional({ minLength: 1 })
  @ValidateIf((_, value) => value !== undefined)
  @Trim()
  @IsString()
  @IsNotEmpty({ message: 'description must not be blank' })
  description?: string;

  @ApiPropertyOptional({
    example: '19.90',
    description: `Price in USD from ${PRODUCT_MIN_PRICE.toFixed(2)} to ${PRODUCT_MAX_PRICE.toFixed(2)}, with exactly two decimal places`,
  })
  @ValidateIf((_, value) => value !== undefined)
  @IsDecimal({ force_decimal: true, decimal_digits: '2' })
  price?: string;

  @ApiPropertyOptional({ minimum: 0, maximum: 2147483647 })
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  @Max(2147483647)
  availableQuantity?: number;
}
