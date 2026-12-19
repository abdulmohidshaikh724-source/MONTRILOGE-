import type { CurrencyCode } from './validation';

export interface CurrencyMeta {
  code: CurrencyCode;
  label: string;
  symbol: string;
  /** Indicative reference rate relative to 1 USD. Manual confirmation applies before payment. */
  indicativeRateFromUsd: number;
  decimals: number;
}

export const CURRENCY_RATE_SOURCE = 'Manual reference rates (indicative only)';
export const CURRENCY_RATE_UPDATED = '2026-12-19';

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  USD: { code: 'USD', label: 'US Dollar', symbol: '$', indicativeRateFromUsd: 1, decimals: 0 },
  PKR: { code: 'PKR', label: 'Pakistani Rupee', symbol: 'PKR ', indicativeRateFromUsd: 278, decimals: 0 },
  EUR: { code: 'EUR', label: 'Euro', symbol: '€', indicativeRateFromUsd: 0.92, decimals: 0 },
  GBP: { code: 'GBP', label: 'British Pound', symbol: '£', indicativeRateFromUsd: 0.79, decimals: 0 },
  AED: { code: 'AED', label: 'UAE Dirham', symbol: 'AED ', indicativeRateFromUsd: 3.67, decimals: 0 },
  SAR: { code: 'SAR', label: 'Saudi Riyal', symbol: 'SAR ', indicativeRateFromUsd: 3.75, decimals: 0 },
  CAD: { code: 'CAD', label: 'Canadian Dollar', symbol: 'CA$', indicativeRateFromUsd: 1.39, decimals: 0 },
  AUD: { code: 'AUD', label: 'Australian Dollar', symbol: 'A$', indicativeRateFromUsd: 1.54, decimals: 0 },
};

export function resolveProductPrice(
  baseUsd: number,
  currency: CurrencyCode,
  manualPrices?: Partial<Record<CurrencyCode, number>>
): { amount: number; isManual: boolean; formatted: string } {
  const meta = CURRENCIES[currency];
  const manual = manualPrices?.[currency];
  if (typeof manual === 'number') {
    return {
      amount: manual,
      isManual: true,
      formatted: formatCurrency(manual, currency),
    };
  }
  const converted = Math.round(baseUsd * meta.indicativeRateFromUsd);
  return {
    amount: converted,
    isManual: false,
    formatted: formatCurrency(converted, currency),
  };
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const meta = CURRENCIES[currency];
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals,
  });
  return `${meta.symbol}${formatted}`;
}
