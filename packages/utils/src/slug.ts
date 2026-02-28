const RESERVED_SLUGS = new Set([
  'app', 'admin', 'api', 'www', 'mail', 'blog', 'help', 'support',
  'status', 'docs', 'dashboard', 'login', 'register', 'auth',
  'assets', 'static', 'cdn', 'media', 'images', 'fonts',
  'webhook', 'webhooks', 'health', 'metrics', 'graphql',
]);

const SLUG_REGEX = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;
const MIN_SLUG_LENGTH = 3;
const MAX_SLUG_LENGTH = 63;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[çÇ]/g, 'c')
    .replace(/[ğĞ]/g, 'g')
    .replace(/[ıİ]/g, 'i')
    .replace(/[öÖ]/g, 'o')
    .replace(/[şŞ]/g, 's')
    .replace(/[üÜ]/g, 'u')
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, MAX_SLUG_LENGTH);
}

export function validateSlug(slug: string): { valid: boolean; error?: string } {
  if (slug.length < MIN_SLUG_LENGTH) {
    return { valid: false, error: `Slug en az ${MIN_SLUG_LENGTH} karakter olmali` };
  }
  if (slug.length > MAX_SLUG_LENGTH) {
    return { valid: false, error: `Slug en fazla ${MAX_SLUG_LENGTH} karakter olmali` };
  }
  if (!SLUG_REGEX.test(slug)) {
    return { valid: false, error: 'Slug sadece kucuk harf, rakam ve tire icermeli' };
  }
  if (RESERVED_SLUGS.has(slug)) {
    return { valid: false, error: 'Bu slug kullanılamaz (reserved)' };
  }
  return { valid: true };
}

export function generateSlug(businessName: string): string {
  const base = slugify(businessName);
  if (base.length < MIN_SLUG_LENGTH) {
    return base + '-menu';
  }
  return base;
}
