import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { db } from '../prisma/db.js';

@Injectable()
export class ProductsService {
  constructor() {}

  async create(createProductDto: CreateProductDto) {
    try {
      const created = await db.orm.public.Products.create({
        name: createProductDto.name,
        description: createProductDto.description ?? '',
        price: createProductDto.price,
        image: createProductDto.image ?? '',
      });
      return created;
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Product with this name already exists');
      }
      throw new InternalServerErrorException('Failed to create product');
    }
  }

  async findAll() {
    try {
      const data = await db.orm.public.Products.all();
      console.log('Products:', data);
      return data;
    } catch (error) {
      console.error('Error fetching products:', error);

      throw new InternalServerErrorException(
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  async findOne(id: number) {
    try {
      const data = await db.orm.public.Products.where((u) =>
        u.id.eq(id),
      ).first();
      return data;
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch products');
    }
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const productFound = await db.orm.public.Products.where((u) =>
      u.id.eq(id),
    ).first();

    if (!productFound) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    try {
      const productUpdated = await db.orm.public.Products.where({
        id: id,
      }).update({
        name: updateProductDto.name,
        description: updateProductDto.description,
        price: updateProductDto.price,
        image: updateProductDto.image,
      });
      return productUpdated;
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Product with this name already exists');
      }
      throw new InternalServerErrorException('Failed to create product');
    }
  }

  async remove(id: number) {
    try {
      const data = await db.orm.public.Products.where((u) =>
        u.id.eq(id),
      ).delete();
      return data;
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch products');
    }
  }
}
