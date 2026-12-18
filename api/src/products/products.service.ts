import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
import {
  PRODUCT_MAX_PRICE,
  PRODUCT_MIN_PRICE,
} from './consts/products.constants.js';

@Injectable()
export class ProductsService {
  constructor(private readonly prismaService: PrismaService) {}

  public async getOneById(id: string) {
    const product = await this.prismaService.product.findUnique({
      where: { id, isActive: true },
      include: {
        seller: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
          },
        },
      },
    });

    if (!product) throw new NotFoundException('Product not found');

    return { ...product, price: this.formatProductPrice(product.price) };
  }

  public async createOne(sellerId: string, dto: CreateProductDto) {
    const { name, description, price, availableQuantity } = dto;
    this.validatePrice(price);

    const product = await this.prismaService.product.create({
      data: { sellerId, name, description, price, availableQuantity },
    });
    return { ...product, price: this.formatProductPrice(product.price) };
  }

  public async updateOne(id: string, sellerId: string, dto: UpdateProductDto) {
    const { name, description, price, availableQuantity } = dto;
    const data = { name, description, price, availableQuantity };

    if (Object.values(data).every((value) => value === undefined)) {
      throw new BadRequestException('At least one field must be provided');
    }

    if (price !== undefined) this.validatePrice(price);

    try {
      const product = await this.prismaService.product.update({
        where: { id_sellerId: { id, sellerId } },
        data,
      });
      return { ...product, price: this.formatProductPrice(product.price) };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Product not found');
      }
      throw error;
    }
  }

  private validatePrice(price: string): void {
    const value = new Prisma.Decimal(price);
    if (
      value.lessThan(PRODUCT_MIN_PRICE) ||
      value.greaterThan(PRODUCT_MAX_PRICE)
    ) {
      throw new BadRequestException(
        `Price must be between ${PRODUCT_MIN_PRICE.toFixed(2)} and ${PRODUCT_MAX_PRICE.toFixed(2)} USD`,
      );
    }
  }

  private formatProductPrice(price: Prisma.Decimal): string {
    return price.toFixed(2);
  }
}
