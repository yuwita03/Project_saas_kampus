import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { ProductService } from "./product.service";
@Controller("/api/products")
export class ProductController {

  constructor(
    private productService: ProductService,
  ) {}

  @Post()
  async create(
    @Body() request,
  ) {
    return {
      data:
        await this.productService.create(
          request,
        ),
    };
  }

  @Get()
  async getAll() {
    return {
      data:
        await this.productService.getAll(),
    };
  }

  @Get("/:id")
  async getById(
    @Param("id") id: string,
  ) {
    return {
      data:
        await this.productService.getById(
          Number(id),
        ),
    };
  }

  @Patch("/:id")
  async update(
    @Param("id") id: string,
    @Body() request,
  ) {
    return {
      data:
        await this.productService.update(
          Number(id),
          request,
        ),
    };
  }

  @Delete("/:id")
  async delete(
    @Param("id") id: string,
  ) {
    return {
      data:
        await this.productService.delete(
          Number(id),
        ),
    };
  }
}