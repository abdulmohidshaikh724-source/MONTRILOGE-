export const SUPPORTED_CURRENCIES = [
  'USD',
  'PKR',
  'EUR',
  'GBP',
  'AED',
  'SAR',
  'CAD',
  'AUD',
] as const;

export type CurrencyCode = (typeof SUPPORTED_CURRENCIES)[number];

export const LICENCE_TYPES = [
  'Personal Use',
  'Commercial Use',
  'Extended Commercial Use',
] as const;

export type LicenceType = (typeof LICENCE_TYPES)[number];

export const ORDER_STATUSES = [
  'Inquiry Started',
  'Awaiting Availability Confirmation',
  'Awaiting Payment',
  'Payment Under Review',
  'Payment Confirmed',
  'Ready for Delivery',
  'Delivered',
  'Cancelled',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const FIELD_LIMITS = {
  id: 128,
  displayName: 100,
  email: 200,
  photoURL: 500,
  company: 120,
  country: 80,
  whatsappNumber: 30,
  sku: 64,
  productName: 160,
  category: 100,
  notes: 600,
  exchangeRateNote: 200,
} as const;

export function normalizeDocId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, FIELD_LIMITS.id);
}

export function trimToLimit(raw: string, max: number): string {
  return raw.trim().slice(0, max);
}

export function checkHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}
