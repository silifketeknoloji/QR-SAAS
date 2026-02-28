export const RATE_LIMITS = {
  PUBLIC: { ttl: 60000, limit: 60 },        // 60 req/min for public endpoints
  AUTH: { ttl: 60000, limit: 10 },          // 10 req/min for auth endpoints
  AUTHENTICATED: { ttl: 60000, limit: 100 }, // 100 req/min for authenticated users
  QR_TRACK: { ttl: 60000, limit: 200 },     // 200 req/min for QR tracking
  UPLOAD: { ttl: 60000, limit: 10 },        // 10 req/min for uploads
} as const;
