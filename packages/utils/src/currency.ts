const CURRENCY_CONFIG: Record<string, { locale: string; symbol: string; decimals: number }> = {
  TRY: { locale: 'tr-TR', symbol: '₺', decimals: 2 },
  USD: { locale: 'en-US', symbol: '$', decimals: 2 },
  EUR: { locale: 'de-DE', symbol: '€', decimals: 2 },
  GBP: { locale: 'en-GB', symbol: '£', decimals: 2 },
};

export function formatCurrency(
  amount: number,
  currency: string = 'TRY',
): string {
  const config = CURRENCY_CONFIG[currency];
  if (!config) {
    return `${amount.toFixed(2)} ${currency}`;
  }

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: config.decimals,
    maximumFractionDigits: config.decimals,
  }).format(amount);
}

export function parseCurrency(value: string): number {
  const cleaned = value.replace(/[^\d.,-]/g, '').replace(',', '.');
  return parseFloat(cleaned) || 0;
}
