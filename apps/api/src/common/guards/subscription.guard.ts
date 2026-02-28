import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { FEATURE_KEY } from '../decorators/require-feature.decorator';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../cache/redis.service';
import { JwtPayload } from '@qrmenu/shared-types';

@Injectable()
export class SubscriptionGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredFeature = this.reflector.getAllAndOverride<string>(FEATURE_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredFeature) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user as JwtPayload;

    if (!user) return false;
    if (user.role === 'super_admin') return true;

    // Check plan features (cache-first)
    const cacheKey = `subscription:features:${user.tenantId}`;
    let features = await this.redis.getJson<string[]>(cacheKey);

    if (!features) {
      const tenant = await this.prisma.tenant.findUnique({
        where: { id: user.tenantId },
        select: { subscriptionTier: true },
      });

      if (!tenant) return false;

      const plan = await this.prisma.subscriptionPlan.findUnique({
        where: { slug: tenant.subscriptionTier },
        select: { features: true },
      });

      features = (plan?.features as string[]) || [];
      await this.redis.setJson(cacheKey, features, 600); // 10 min cache
    }

    if (!features.includes(requiredFeature)) {
      throw new ForbiddenException(
        `Bu ozellik mevcut planınızda bulunmuyor. Lutfen planınizi yükseltin.`,
      );
    }

    return true;
  }
}
