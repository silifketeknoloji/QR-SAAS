import { LocalizedText } from './types';

export function formatPrice(price: number, currency = 'TRY'): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency,
  }).format(price);
}

export function getText(text: LocalizedText | string | undefined | null, locale = 'tr'): string {
  if (!text) return '';
  if (typeof text === 'string') return text;
  return (locale === 'tr' ? text.tr : text.en) || text.tr || text.en || '';
}

const DAY_NAMES_TR = ['Pazar', 'Pazartesi', 'Sali', 'Carsamba', 'Persembe', 'Cuma', 'Cumartesi'];
const DAY_NAMES_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function getDayName(day: number, locale = 'tr'): string {
  const names = locale === 'tr' ? DAY_NAMES_TR : DAY_NAMES_EN;
  return names[day] || '';
}
