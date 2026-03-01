import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  namespace: '/orders',
  cors: { origin: '*' },
})
export class OrdersGateway {
  @WebSocketServer()
  server!: Server;

  @SubscribeMessage('join-tenant')
  handleJoinTenant(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tenantId: string },
  ) {
    client.join(`tenant:${data.tenantId}`);
  }

  @SubscribeMessage('join-session')
  handleJoinSession(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tenantId: string; sessionId: string },
  ) {
    client.join(`session:${data.tenantId}:${data.sessionId}`);
  }

  emitNewOrder(tenantId: string, order: any) {
    this.server.to(`tenant:${tenantId}`).emit('new-order', order);
  }

  emitOrderStatusChanged(tenantId: string, order: any) {
    this.server.to(`tenant:${tenantId}`).emit('order-status-changed', order);
    this.server
      .to(`session:${tenantId}:${order.sessionId}`)
      .emit('order-status-changed', order);
  }
}
