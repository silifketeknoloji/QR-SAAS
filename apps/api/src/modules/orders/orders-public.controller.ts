import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { Public } from '../../common/decorators/public.decorator';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersGateway } from './orders.gateway';

@ApiTags('Public Orders')
@Controller('public')
export class OrdersPublicController {
  constructor(
    private ordersService: OrdersService,
    private ordersGateway: OrdersGateway,
  ) {}

  @Public()
  @Post(':slug/orders')
  async createOrder(@Param('slug') slug: string, @Body() dto: CreateOrderDto) {
    const order = await this.ordersService.createOrder(slug, dto);

    // WebSocket ile isletmeye bildir
    this.ordersGateway.emitNewOrder(order.tenantId, order);

    return order;
  }

  @Public()
  @Get(':slug/orders/session/:sessionId')
  getSessionOrders(
    @Param('slug') slug: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.ordersService.getSessionOrders(slug, sessionId);
  }

  @Public()
  @Get(':slug/ordering-enabled')
  async isOrderingEnabled(@Param('slug') slug: string) {
    const enabled = await this.ordersService.isOrderingEnabled(slug);
    return { enabled };
  }
}
