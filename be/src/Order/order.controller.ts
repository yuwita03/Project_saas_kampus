import { Body, Controller, Delete, Get, HttpException, Param, Patch, Post, Req } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './create-order.dto';

const allowedRoles = ['admin', 'superadmin', 'kasir', 'manager'];

@Controller('/api/orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  async create(@Req() req: any, @Body() body: CreateOrderDto) {
    if (!req.user) throw new HttpException('Unauthorized', 401);
    return this.orderService.create(req.user.id, body);
  }

  @Get('report')
  async getReport(@Req() req: any) {
    if (!allowedRoles.includes(req.user?.role)) throw new HttpException('Forbidden', 403);
    return { data: await this.orderService.getReport() };
  }

  @Get()
  async getAll(@Req() req: any) {
    if (!req.user) throw new HttpException('Unauthorized', 401);
    if (!allowedRoles.includes(req.user.role)) throw new HttpException('Forbidden', 403);
    return { data: await this.orderService.getAll() };
  }

  @Get('/my/orders')
  async myOrders(@Req() req: any) {
    if (!req.user) throw new HttpException('Unauthorized', 401);
    return { data: await this.orderService.findByUser(req.user.id) };
  }

  @Get(':id')
  async getById(@Req() req: any, @Param('id') id: string) {
    if (!req.user) throw new HttpException('Unauthorized', 401);
    return { data: await this.orderService.getById(Number(id), req.user) };
  }

  @Patch(':id/status')
  async updateStatus(@Req() req: any, @Param('id') id: string, @Body() body: any) {
    if (!allowedRoles.includes(req.user?.role)) throw new HttpException('Forbidden', 403);
    return this.orderService.updateStatus(Number(id), body.status);
  }

  @Delete(':id')
  async delete(@Req() req: any, @Param('id') id: string) {
    if (!allowedRoles.includes(req.user?.role)) throw new HttpException('Forbidden', 403);
    return this.orderService.delete(Number(id));
  }
}