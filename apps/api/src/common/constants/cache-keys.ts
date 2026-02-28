export const CACHE_KEYS = {
  TENANT_SLUG: (slug: string) => `tenant:slug:${slug}`,
  TENANT_ID: (id: string) => `tenant:id:${id}`,
  MENU_FULL: (tenantId: string) => `menu:full:${tenantId}`,
  MENU_CATEGORY: (tenantId: string, catId: string) => `menu:category:${tenantId}:${catId}`,
  TEMPLATE_ACTIVE: (tenantId: string) => `template:active:${tenantId}`,
  PROFILE: (tenantId: string) => `profile:${tenantId}`,
  QR_CODE: (code: string) => `qr:${code}`,
  ANALYTICS_OVERVIEW: (tenantId: string) => `analytics:overview:${tenantId}`,
  SUBSCRIPTION_FEATURES: (tenantId: string) => `subscription:features:${tenantId}`,
  SUBSCRIPTION_LIMITS: (tenantId: string) => `subscription:limits:${tenantId}`,
  SCAN_DEDUP: (qrId: string, sessionId: string) => `scan_dedup:${qrId}:${sessionId}`,
} as const;

export const CACHE_TTL = {
  TENANT: 300,
  TENANT_SLUG: 300,
  MENU: 120,
  MENU_FULL: 120,
  TEMPLATE: 300,
  TEMPLATE_ACTIVE: 300,
  PROFILE: 300,
  QR_CODE: 300,
  ANALYTICS: 300,
  ANALYTICS_OVERVIEW: 300,
  SUBSCRIPTION: 600,
  SCAN_DEDUP: 1800,
} as const;

// Alias exports for convenience
export const CacheKeys = CACHE_KEYS;
export const CacheTTL = CACHE_TTL;
