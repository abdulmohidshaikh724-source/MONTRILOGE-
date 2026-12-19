export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  slug: string;
  title: string;
  shortTitle: string;
  effectiveNote: string;
  summary: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    effectiveNote: 'Draft policy — review with qualified legal counsel for applicable jurisdictions before public launch.',
    summary:
      'Explains honestly what information is stored when you browse MONTRILOGE, sign in with Google, save wishlist items, or start a manual WhatsApp order inquiry.',
    sections: [
      {
        heading: '1. Overview & Minimal Data Collection',
        paragraphs: [
          'MONTRILOGE respects visitor privacy and collects only the information needed to support customer accounts, saved products, and manual order inquiries. Guests may browse public pages without signing in.',
        ],
      },
      {
        heading: '2. Information Stored When You Sign In',
        paragraphs: [
          'When you choose to sign in with Google (powered by Firebase Authentication), we receive your Google display name, verified email address, account ID, and optional profile photo URL. Inside your private customer profile in Cloud Firestore, you may optionally add your company name, country, WhatsApp number, and preferred display currency.',
        ],
        bullets: [
          'Order inquiries store product name, SKU, selected licence, indicative displayed price/currency, order status, and optional customer notes.',
          'Wishlist items store only the product reference saved by your account.',
          'Access is restricted by Firestore security rules to your own verified Google account.',
        ],
      },
      {
        heading: '3. Inquiries via WhatsApp and Email',
        paragraphs: [
          'Project briefs and product orders open WhatsApp (wa.me/923313538623) or your email client (montriloge@gmail.com) with a prefilled message. MONTRILOGE does not automatically send messages on your behalf, and messages you send are governed by WhatsApp’s or your email provider’s respective policies.',
        ],
      },
      {
        heading: '4. Analytics & Cookies',
        paragraphs: [
          'No third-party advertising trackers or live analytics IDs are active until explicitly configured by the owner. Cookie consent preferences are stored locally in your browser so we remember your choice.',
        ],
      },
      {
        heading: '5. Contact for Privacy Questions',
        paragraphs: [
          'For account questions or deletion requests, email montriloge@gmail.com or message +923313538623 on WhatsApp.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms & Conditions',
    shortTitle: 'Terms & Conditions',
    effectiveNote: 'Draft policy — subject to jurisdiction-specific legal review prior to commercial launch.',
    summary:
      'Governs use of the MONTRILOGE website, demonstration portfolio previews, service inquiries, and manual digital product ordering workflow.',
    sections: [
      {
        heading: '1. Scope of Website',
        paragraphs: [
          'MONTRILOGE presents digital technology and creative studio services, portfolio demonstrations, and a digital-products marketplace. No content on this website constitutes a binding offer until availability, scope, final pricing, and terms are confirmed directly in writing.',
        ],
      },
      {
        heading: '2. Individual Service Quotations',
        paragraphs: [
          'Custom agency services do not carry universal fixed prices. Every engagement is scoped and quoted individually based on project requirements, deliverables, and timeline.',
        ],
      },
      {
        heading: '3. Manual Ordering & Payment Confirmation',
        paragraphs: [
          'No online payment gateway is integrated at launch. Clicking "Order via WhatsApp" creates an inquiry record marked "Inquiry Started" and prepares a prefilled message. Orders are never treated as paid or confirmed until MONTRILOGE manually verifies availability and payment.',
        ],
      },
      {
        heading: '4. Currency Display Disclaimer',
        paragraphs: [
          'Multi-currency prices shown via automatic reference rates are indicative only. The actual payment currency and final payable amount are confirmed manually prior to payment.',
        ],
      },
      {
        heading: '5. Portfolio Demonstrations',
        paragraphs: [
          'Portfolio demos (including AUREL — FORM 01, NOIRÉ PARFUMS, and Sift) showcase creative and technical concepts and do not represent live commercial retail stores unless explicitly stated.',
        ],
      },
    ],
  },
  {
    slug: 'licence',
    title: 'Digital Product Licence & Usage Policy',
    shortTitle: 'Licence & Usage',
    effectiveNote: 'Draft policy — each live product’s actual rights and licence terms must be verified before sale.',
    summary:
      'Defines the general framework for Personal Use, Commercial Use, and Extended Commercial Use licences offered across applicable digital products.',
    sections: [
      {
        heading: '1. Product-Specific Licensing',
        paragraphs: [
          'Not every digital product supports every licence type. Only the licence options explicitly displayed and confirmed on a product’s page and written order confirmation apply.',
        ],
      },
      {
        heading: '2. Licence Tiers (General Framework)',
        bullets: [
          'Personal Use: Intended for a single individual’s personal, study, or non-commercial project. Redistribution, resale, or public file sharing is prohibited.',
          'Commercial Use: Permits use inside one specified commercial brand, product, or client project, without reselling the raw template/asset as a competing standalone product.',
          'Extended Commercial Use: Available only where explicitly offered and agreed in writing for multiple projects or broader distribution scope.',
        ],
        paragraphs: [],
      },
      {
        heading: '3. Third-Party Assets & Creator Rights',
        paragraphs: [
          'Any third-party creator products distributed by MONTRILOGE must have documented resale or distribution rights. Fonts, icons, or external libraries may carry separate upstream licences.',
        ],
      },
      {
        heading: '4. Update Policies',
        paragraphs: [
          'Update eligibility varies per product—Lifetime Updates, Limited-Period Updates, Paid Upgrades, or No Included Updates—and is stated individually on each product listing.',
        ],
      },
    ],
  },
  {
    slug: 'refunds',
    title: 'Refund & Replacement Policy',
    shortTitle: 'Refunds & Replacements',
    effectiveNote: 'Draft policy — review against applicable consumer protection laws in buyer jurisdictions.',
    summary:
      'Provides transparent expectations for digital products after delivery while honoring valid consumer rights and fixing faulty files caused by MONTRILOGE.',
    sections: [
      {
        heading: '1. Digital Products General Rule',
        paragraphs: [
          'Because digital files cannot be physically returned once accessed, delivered digital products are generally non-refundable after delivery, except where a refund or remedy is required by applicable consumer protection law.',
        ],
      },
      {
        heading: '2. Faulty, Corrupt, or Incorrect Files',
        paragraphs: [
          'If MONTRILOGE supplies a file that is corrupt, incomplete, incorrect, or materially fails to match the confirmed deliverable specification, we will provide an appropriate correction, replacement file, or technical fix after verification.',
        ],
      },
      {
        heading: '3. Pre-Payment Cancellations',
        paragraphs: [
          'You may cancel an order inquiry marked "Inquiry Started" before sending payment via WhatsApp or from your Customer Dashboard.',
        ],
      },
      {
        heading: '4. How to Report an Issue',
        paragraphs: [
          'Share your Order ID and a brief description of the issue via WhatsApp (+923313538623) or email (montriloge@gmail.com).',
        ],
      },
    ],
  },
  {
    slug: 'delivery',
    title: 'Delivery Policy',
    shortTitle: 'Delivery Policy',
    effectiveNote: 'Draft policy — automated expiring download links require backend storage integration.',
    summary:
      'Outlines how verified digital orders are delivered after manual payment confirmation.',
    sections: [
      {
        heading: '1. Verification Before Delivery',
        paragraphs: [
          'Digital products are never released automatically prior to manual payment verification. Once confirmed, your order moves to "Payment Confirmed" and then "Ready for Delivery".',
        ],
      },
      {
        heading: '2. Supported Delivery Methods',
        bullets: [
          'WhatsApp File or Link Delivery: Direct manual delivery to your verified WhatsApp conversation.',
          'Secure Download Link (Integration-Ready): Authenticated, time-limited download links issued once private file storage and server-side link signing are configured.',
        ],
        paragraphs: [],
      },
      {
        heading: '3. Download Limits & Access Protection',
        paragraphs: [
          'Permanent public file URLs are avoided. Where signed download delivery is active, links may carry expiry times and maximum download counts tied to your customer account.',
        ],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie Policy',
    shortTitle: 'Cookie Policy',
    effectiveNote: 'Draft policy — update immediately if third-party analytics or ad scripts are enabled later.',
    summary:
      'Explains essential browser storage used for authentication sessions, preferences, and optional future analytics consent.',
    sections: [
      {
        heading: '1. Essential Storage & Sessions',
        paragraphs: [
          'This website uses essential browser storage and Firebase Authentication session mechanisms required to keep you signed in securely via Google Sign-In, remember your preferred display currency, and record your cookie consent choice.',
        ],
      },
      {
        heading: '2. Optional Analytics',
        paragraphs: [
          'No third-party marketing or behavioral analytics tracking scripts are currently loaded. If a privacy-conscious analytics provider is configured later, it will run only after you select Accept under the consent controls.',
        ],
      },
      {
        heading: '3. Managing Your Choice',
        paragraphs: [
          'You can update your cookie preference at any time using the Cookie Preferences link in the website footer, or clear site data directly in your browser settings.',
        ],
      },
    ],
  },
];

export function getLegalBySlug(slug: string): LegalDocument | undefined {
  return LEGAL_DOCUMENTS.find((d) => d.slug === slug);
}
