import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { JwtPayload } from '@qrmenu/shared-types';

/**
 * Sets the tenant ID on the request object for downstream guards and services.
 * The actual RLS set_config happens in the PrismaService.withTenantContext() calls
 * within each service method.
 */
@Injectable()
export class TenantContextInterceptor implements NestInterceptor {
  constructor(private reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest();

    if (!isPublic && request.user) {
      const user = request.user as JwtPayload;
      // Set tenant ID from JWT for authenticated routes
      if (user.tenantId && !request.tenantId) {
        request.tenantId = user.tenantId;
      }
    }

    return next.handle();
  }
}
