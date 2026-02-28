import { createHash, randomBytes } from 'crypto';

export function hashSHA256(data: string, salt?: string): string {
  const input = salt ? `${data}:${salt}` : data;
  return createHash('sha256').update(input).digest('hex');
}

export function generateRandomCode(length: number = 8): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = randomBytes(length);
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars[bytes[i]! % chars.length];
  }
  return result;
}

export function generateFamilyId(): string {
  return randomBytes(32).toString('hex');
}
