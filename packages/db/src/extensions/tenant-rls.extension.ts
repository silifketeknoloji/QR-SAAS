import { PrismaClient } from '@prisma/client';

/**
 * Wraps Prisma queries in a transaction that sets the tenant context
 * for PostgreSQL Row-Level Security (RLS).
 *
 * Neon uses PgBouncer in transaction mode, so we must use
 * set_config() with local=TRUE (transaction-scoped) instead of SET LOCAL.
 *
 * Usage:
 *   const result = await withTenantContext(prisma, tenantId, async (tx) => {
 *     return tx.product.findMany();
 *   });
 */
export async function withTenantContext<T>(
  prisma: PrismaClient,
  tenantId: string,
  callback: (tx: Omit<PrismaClient, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'>) => Promise<T>,
): Promise<T> {
  return prisma.$transaction(async (tx) => {
    // Set tenant context for RLS - transaction-local (TRUE = local to current transaction)
    await tx.$executeRaw`SELECT set_config('app.current_tenant_id', ${tenantId}, TRUE)`;
    return callback(tx);
  });
}

/**
 * Sets the super admin bypass flag for RLS policies.
 * Use this for admin operations that need to access all tenants.
 */
export async function withSuperAdminContext<T>(
  prisma: PrismaClient,
  callback: (tx: Omit<PrismaClient, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'>) => Promise<T>,
): Promise<T> {
  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT set_config('app.is_super_admin', 'true', TRUE)`;
    return callback(tx);
  });
}
