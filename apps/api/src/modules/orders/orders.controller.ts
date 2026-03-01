import { Controller, Get, Patch, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';
import { RequireFeature } from '../../common/decorators/require-feature.decorator';
import { SubscriptionGuard } from '../../common/guards/subscription.guard';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrderStatus } from '@prisma/client';
import { OrdersGateway } from './orders.gateway';

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(SubscriptionGuard)
@RequireFeature('ordering')
@Controller('orders')
export class OrdersController {
  constructor(
    private ordersService: OrdersService,
    private ordersGateway: OrdersGateway,
  ) {}

  @Get()
  findAll(
    @CurrentTenant() tenantId: string,
    @Query('status') status?: OrderStatus,
    @Query('tableNumber') tableNumber?: string,
  ) {
    return this.ordersService.findAll(tenantId, status, tableNumber);
  }

  @Get('active')
  findActive(@CurrentTenant() tenantId: string) {
    return this.ordersService.findActive(tenantId);
  }

  @Get('pending-count')
  getPendingCount(@CurrentTenant() tenantId: string) {
    return this.ordersService.getPendingCount(tenantId);
  }

  @Patch(':id/status')
  async updateStatus(
    @CurrentTenant() tenantId: string,
    @Param('id') id: string,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    const order = await this.ordersService.updateStatus(tenantId, id, dto.status);

    // WebSocket ile bildir
    this.ordersGateway.emitOrderStatusChanged(tenantId, order);

    return order;
  }
}
