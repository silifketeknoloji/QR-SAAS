import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from './database/database.module';
import { CacheModule } from './cache/cache.module';
import { AuthModule } from './modules/auth/auth.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { MenuModule } from './modules/menu/menu.module';
import { QrModule } from './modules/qr/qr.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { TemplatesModule } from './modules/templates/templates.module';
import { SubscriptionsModule } from './modules/subscriptions/subscriptions.module';
import { UploadsModule } from './modules/uploads/uploads.module';
import { PublicMenuModule } from './modules/public-menu/public-menu.module';
import { AdminModule } from './modules/admin/admin.module';
import { ProfileModule } from './modules/business-profile/profile.module';
import { OrdersModule } from './modules/orders/orders.module';
import { HealthModule } from './health/health.module';
import { MailModule } from './modules/mail/mail.module';
import { CorrelationIdMiddleware } from './common/middleware/correlation-id.middleware';

@Module({
  imports: [
    // Global infrastructure
    ThrottlerModule.forRoot([
      { name: 'short', ttl: 1000, limit: 10 },     // 10 req/sec
      { name: 'medium', ttl: 60000, limit: 100 },   // 100 req/min
      { name: 'long', ttl: 3600000, limit: 1000 },  // 1000 req/hr
    ]),
    ScheduleModule.forRoot(),
    DatabaseModule,
    CacheModule,
    MailModule,

    // Feature modules
    AuthModule,
    TenantsModule,
    ProfileModule,
    MenuModule,
    TemplatesModule,
    QrModule,
    AnalyticsModule,
    SubscriptionsModule,
    UploadsModule,
    PublicMenuModule,
    OrdersModule,
    AdminModule,
    HealthModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationIdMiddleware).forRoutes('*');
  }
}
