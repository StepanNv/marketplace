import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { SellerGuard } from '../auth/guards/seller.guard.js';
import type { AuthRequest } from '../auth/types/auth-request.type.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductsService } from './products.service.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get(':id')
  public getOneById(@Param('id', ParseUUIDPipe) id: string) {
    return this.productsService.getOneById(id);
  }

  @ApiCookieAuth('JWT')
  @UseGuards(JwtAuthGuard, SellerGuard)
  @Post()
  public createOne(@Req() req: AuthRequest, @Body() dto: CreateProductDto) {
    return this.productsService.createOne(req.user.userId, dto);
  }

  @ApiCookieAuth('JWT')
  @UseGuards(JwtAuthGuard, SellerGuard)
  @Patch(':id')
  public updateOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: AuthRequest,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productsService.updateOne(id, req.user.userId, dto);
  }
}
