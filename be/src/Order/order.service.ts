import { HttpException, Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { CreateOrderDto } from './create-order.dto';

@Injectable()
export class OrderService {
  constructor(private prismaService: PrismaService) {}

  async create(userId: number, request: CreateOrderDto) {
    if (!request.items || request.items.length === 0) {
      throw new HttpException('Items required', 400);
    }

    let total = 0;
    const orderItems: { productId: number; qty: number; price: number }[] = [];

    for (const item of request.items) {
      const product = await this.prismaService.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) throw new HttpException('Product not found', 404);

      if (product.stock < item.qty) {
        throw new HttpException(`${product.name} stock not enough`, 400);
      }

      total += product.price * item.qty;
      orderItems.push({ productId: product.id, qty: item.qty, price: product.price });
    }

    const order = await this.prismaService.order.create({
      data: {
        userId,
        total,
        items: { create: orderItems },
        payment: { create: { method: request.paymentMethod, amount: total } },
      },
      include: {
        items: { include: { product: true } },
        payment: true,
        user: true,
      },
    });

    for (const item of request.items) {
      await this.prismaService.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.qty } },
      });
    }

    return { message: 'Order success', data: order };
  }

  async findAll() {
    return this.prismaService.order.findMany({
      include: {
        items: { include: { product: true } },
        payment: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByUser(userId: number) {
    return this.prismaService.order.findMany({
      where: { userId },
      include: {
        items: { include: { product: true } },
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: number, status: string) {
    return this.prismaService.order.update({
      where: { id },
      data: { status },
    });
  }

  async getAll() {
    return this.prismaService.order.findMany({
      include: {
        user: true,
        payment: true,
        items: { include: { product: true } },
      },
    });
  }

  async delete(id: number) {
    return this.prismaService.order.delete({ where: { id } });
  }

  async getById(id: number, user: any) {
    const order = await this.prismaService.order.findUnique({
      where: { id },
      include: {
        user: true,
        payment: true,
        items: { include: { product: true } },
      },
    });

    if (!order) throw new HttpException('Order not found', 404);

    const allowedRoles = ['admin', 'superadmin', 'kasir'];
    const isAdmin = allowedRoles.includes(user.role);
    const isOwner = order.userId === user.id;

    if (!isAdmin && !isOwner) throw new HttpException('Forbidden', 403);

    return order;
  }

  async getReport() {
    const items = await this.prismaService.orderItem.groupBy({
      by: ['productId'],
      _sum: { qty: true, price: true },
      _count: { productId: true },
      orderBy: { _sum: { qty: 'desc' } },
    });

    const productIds = items.map((item) => item.productId);
    const products = await this.prismaService.product.findMany({
      where: { id: { in: productIds } },
    });

    const report = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        productId: item.productId,
        name: product?.name ?? 'Unknown',
        category: product?.category ?? '-',
        totalQty: item._sum.qty,
        totalRevenue: (item._sum.qty ?? 0) * (product?.price ?? 0),
      };
    });

    const totalRevenue = report.reduce((acc, item) => acc + item.totalRevenue, 0);
    const totalQty = report.reduce((acc, item) => acc + (item.totalQty ?? 0), 0);

    return {
      summary: { totalRevenue, totalQty, totalProducts: report.length },
      bestseller: report[0] ?? null,
      products: report,
    };
  }
}