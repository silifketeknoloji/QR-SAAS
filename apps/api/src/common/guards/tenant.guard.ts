import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { JwtPayload } from '@qrmenu/shared-types';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user as JwtPayload;
    const tenantId = request.tenantId as string;

    if (!user || !tenantId) return false;

    // Super admin can access any tenant
    if (user.role === 'super_admin') return true;

    // User must belong to the requested tenant
    if (user.tenantId !== tenantId) {
      throw new ForbiddenException('Bu tenant\'a erisim yetkiniz yok');
    }

    return true;
  }
}
