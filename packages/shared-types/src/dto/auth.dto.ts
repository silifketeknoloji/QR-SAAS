export interface RegisterDto {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  businessName: string;
  slug: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    role: string;
    firstName?: string;
    lastName?: string;
  };
  tenant: {
    id: string;
    name: string;
    slug: string;
    subscriptionTier: string;
  };
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  tenantId: string;
  tenantRole: string;
  tier: string;
  iat?: number;
  exp?: number;
}
