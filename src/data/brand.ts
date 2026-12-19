export const BRAND = {
  name: 'MONTRILOGE',
  tagline: 'Beyond Digital. Beyond Ordinary.',
  secondaryStatement: 'Where Vision Becomes Reality.',
  description:
    'MONTRILOGE is a vision shaped by ambition, driven by innovation, and defined by excellence. We operate at the intersection of imagination and technology, creating distinctive digital experiences and turning ambitious visions into reliable digital realities.',
  country: 'Pakistan',
  email: 'montriloge@gmail.com',
  whatsappNumber: '+923313538623',
  whatsappHref: 'https://wa.me/923313538623',
  emailHref: 'mailto:montriloge@gmail.com',
} as const;

export const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://www.instagram.com/montriloge?gwpx=MWR6ZTd5NjJqcGQ5NQ==' },
  { name: 'TikTok', url: 'https://vm.tiktok.com/ZS9a5aDNjFGCD-4Uj88/' },
  { name: 'Facebook', url: 'https://www.facebook.com/share/18rNFHtevz/' },
  { name: 'YouTube', url: 'https://www.youtube.com/@MONTRILOGE' },
  { name: 'X', url: 'https://x.com/MONTRILOGE' },
  { name: 'Threads', url: 'https://www.threads.com/@montriloge' },
  { name: 'Discord', url: 'https://discord.gg/a7KbUdv6yK' },
  { name: 'Reddit', url: 'https://www.reddit.com/u/MONTRILOGE/s/9hXxPjMxZf' },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Placeholder configuration hook for future privacy-conscious analytics (e.g., Plausible, GA4 with Consent Mode).
 * Leave empty until credentials are configured. No fabricated analytics data is ever displayed.
 */
export const ANALYTICS_CONFIG = {
  provider: '' as '' | 'plausible' | 'ga4',
  measurementId: '',
};

export type AnalyticsEventName =
  | 'page_view'
  | 'product_click'
  | 'whatsapp_inquiry_click'
  | 'email_inquiry_click'
  | 'project_brief_generated';

export function trackEvent(eventName: AnalyticsEventName, properties?: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  const consent = window.localStorage.getItem('montriloge_cookie_consent');
  if (consent !== 'accepted') return;
  if (!ANALYTICS_CONFIG.provider || !ANALYTICS_CONFIG.measurementId) return;
  // Ready for real analytics SDK dispatch when configured.
  void eventName;
  void properties;
}
