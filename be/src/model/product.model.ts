export class CreateProductRequest {
  name?: string;
  price?: number;
  category?: string;
  stock?: number;
  image?: string;
  description?: string;
}

export class UpdateProductRequest {
  name?: string;
  price?: number;
  category?: string;
  stock?: number;
  image?: string;
  description?: string;
}

export class ProductResponse {
  id?: number;
  name?: string;
  price?: number;
  category?: string;
  stock?: number;
  image?: string;
  description?: string;
}