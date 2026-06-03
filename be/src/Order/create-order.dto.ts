// src/Order/create-order.dto.ts

export class CreateOrderDto {
  paymentMethod!: string;

  items!: {
    productId: number;
    qty: number;
  }[];
}