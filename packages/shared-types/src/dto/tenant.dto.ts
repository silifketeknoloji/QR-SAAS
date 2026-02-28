export interface TenantResponse {
  id: string;
  name: string;
  slug: string;
  status: string;
  subscriptionTier: string;
  settings: Record<string, unknown>;
  createdAt: string;
}

export interface UpdateTenantDto {
  name?: string;
  settings?: Record<string, unknown>;
}

export interface CheckSlugResponse {
  available: boolean;
  slug: string;
  suggestion?: string;
}
