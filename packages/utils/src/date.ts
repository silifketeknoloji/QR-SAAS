export function formatDate(
  date: string | Date,
  locale: string = 'tr-TR',
  options?: Intl.DateTimeFormatOptions,
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(locale, options ?? {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatRelativeDate(date: string | Date, locale: string = 'tr-TR'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return locale === 'tr-TR' ? 'Az once' : 'Just now';
  if (diffMins < 60) return locale === 'tr-TR' ? `${diffMins} dk once` : `${diffMins}m ago`;
  if (diffHours < 24) return locale === 'tr-TR' ? `${diffHours} saat once` : `${diffHours}h ago`;
  if (diffDays < 7) return locale === 'tr-TR' ? `${diffDays} gun once` : `${diffDays}d ago`;

  return formatDate(d, locale);
}

export function toISOString(date: Date = new Date()): string {
  return date.toISOString();
}
