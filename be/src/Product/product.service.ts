import { HttpException, Injectable } from "@nestjs/common";
import { PrismaService } from "src/common/prisma.service";
import { ValidationService } from "src/common/validation.service";
import { ProductValidation } from "./product.validation";

@Injectable()
export class ProductService {

  constructor(
    private prismaService: PrismaService,
    private validationService: ValidationService,
  ) {}

  async create(request) {

    const createRequest =
      this.validationService.validate(
        ProductValidation.CREATE,
        request,
      );

    return await this.prismaService.product.create({
      data: createRequest,
    });
  }

  async getAll() {

    return await this.prismaService.product.findMany();
  }

  async getById(id: number) {

    const product =
      await this.prismaService.product.findUnique({
        where: { id },
      });

    if (!product) {
      throw new HttpException(
        "Product not found",
        404,
      );
    }

    return product;
  }

  async update(
    id: number,
    request,
  ) {

    const updateRequest =
      this.validationService.validate(
        ProductValidation.UPDATE,
        request,
      );

    return await this.prismaService.product.update({
      where: { id },
      data: updateRequest,
    });
  }

  async delete(id: number) {

    await this.prismaService.product.delete({
      where: { id },
    });

    return true;
  }
}