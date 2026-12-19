import type { CurrencyCode, LicenceType } from '../lib/validation';

export type ProductCategory =
  | 'Website Templates & Themes'
  | 'UI Kits & Design Assets'
  | 'Graphics, Icons & Illustrations'
  | 'Social Media Templates'
  | 'E-books & Digital Guides'
  | 'App Templates'
  | 'Software, Scripts & Plugins'
  | 'Digital Planners & Productivity Tools';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Website Templates & Themes',
  'UI Kits & Design Assets',
  'Graphics, Icons & Illustrations',
  'Social Media Templates',
  'E-books & Digital Guides',
  'App Templates',
  'Software, Scripts & Plugins',
  'Digital Planners & Productivity Tools',
];

export interface LicenceOption {
  type: LicenceType;
  priceMultiplier: number;
  summary: string;
}

export interface DigitalProduct {
  id: string;
  sku: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  fullDescription: string;
  /** Indicative sample price in USD; replace with verified actual pricing before live sales. */
  basePriceUsd: number;
  manualPrices?: Partial<Record<CurrencyCode, number>>;
  licences: LicenceOption[];
  fileFormat: string;
  compatibility: string;
  includedFiles: string[];
  systemRequirements: string;
  updatePolicy: 'Lifetime Updates' | 'Limited-Period Updates (12 Months)' | 'Paid Upgrades' | 'No Included Updates';
  deliveryMethod: 'Secure Download Link' | 'WhatsApp File or Link';
  availabilityStatus: 'Sample / Demo Listing' | 'Available for Inquiry' | 'Temporarily Unavailable';
  creatorRights: string;
  visualAccent: string;
  visualStyle: 'grid' | 'monolith' | 'layers' | 'editorial' | 'frames' | 'terminal' | 'mobile' | 'compass';
  faqs: { question: string; answer: string }[];
}

/**
 * SAMPLE / DEMO CATALOG ONLY
 * Replace these sample entries with verified MONTRILOGE or licensed creator products,
 * actual prices, confirmed file deliverables, and verified licences before accepting live payments.
 */
export const PRODUCTS: DigitalProduct[] = [
  {
    id: 'prd-sample-obsidian-web',
    sku: 'MTL-WEB-001',
    slug: 'sample-obsidian-studio-template',
    name: 'Obsidian Studio Website Architecture',
    category: 'Website Templates & Themes',
    shortDescription: 'Sample dark editorial studio template structured for agencies, founders, and technology brands.',
    fullDescription:
      'Sample catalog listing illustrating how website templates are structured in the MONTRILOGE store. Actual downloadable archive, final pricing, and commercial licence terms must be confirmed before ordering.',
    basePriceUsd: 69,
    manualPrices: { PKR: 18500 },
    licences: [
      { type: 'Personal Use', priceMultiplier: 1, summary: 'Single personal or non-commercial portfolio website.' },
      { type: 'Commercial Use', priceMultiplier: 1.6, summary: 'Single commercial brand or client website.' },
      { type: 'Extended Commercial Use', priceMultiplier: 2.8, summary: 'Multiple client deployments under verified written scope.' },
    ],
    fileFormat: 'To be confirmed prior to release (e.g., React + TypeScript ZIP)',
    compatibility: 'Modern desktop & mobile browsers',
    includedFiles: ['Template source structure (placeholder listing)', 'Typography & token reference notes', 'Setup checklist'],
    systemRequirements: 'Node.js LTS environment (for source builds)',
    updatePolicy: 'Limited-Period Updates (12 Months)',
    deliveryMethod: 'WhatsApp File or Link',
    availabilityStatus: 'Sample / Demo Listing',
    creatorRights: 'Sample MONTRILOGE listing — verify final deliverables prior to live release.',
    visualAccent: '#287BFF',
    visualStyle: 'grid',
    faqs: [
      {
        question: 'Is this product immediately downloadable?',
        answer: 'No. This is a sample catalog entry. Actual orders require manual availability confirmation and payment verification via WhatsApp first.',
      },
    ],
  },
  {
    id: 'prd-sample-chrome-uikit',
    sku: 'MTL-UIK-002',
    slug: 'sample-silver-interface-system',
    name: 'Graphite & Silver Interface System',
    category: 'UI Kits & Design Assets',
    shortDescription: 'Sample UI component kit organized for dark SaaS, marketplace, and dashboard layouts.',
    fullDescription:
      'Sample catalog entry showing UI kit specifications, licence selections, and manual ordering flow. Replace with final Figma/code component files and verified pricing prior to launch.',
    basePriceUsd: 49,
    manualPrices: { PKR: 13500 },
    licences: [
      { type: 'Personal Use', priceMultiplier: 1, summary: 'Use in personal study or non-commercial projects.' },
      { type: 'Commercial Use', priceMultiplier: 1.75, summary: 'Use inside one commercial product or brand.' },
    ],
    fileFormat: 'To be confirmed (e.g., FIG / SVG / CSS tokens)',
    compatibility: 'Design tools supporting standard vector/component imports',
    includedFiles: ['Component inventory specification', 'Color & spacing token guide (sample)'],
    systemRequirements: 'Compatible vector/UI design tool',
    updatePolicy: 'No Included Updates',
    deliveryMethod: 'Secure Download Link',
    availabilityStatus: 'Sample / Demo Listing',
    creatorRights: 'Sample MONTRILOGE listing — rights and file contents pending final upload.',
    visualAccent: '#C0B9CC',
    visualStyle: 'layers',
    faqs: [
      {
        question: 'Does this include live Figma links now?',
        answer: 'Not yet. Replace this sample record once the finalized asset package is prepared for distribution.',
      },
    ],
  },
  {
    id: 'prd-sample-icon-geometry',
    sku: 'MTL-GFX-003',
    slug: 'sample-monochrome-geometric-icons',
    name: 'Monochrome Geometric Icon Study',
    category: 'Graphics, Icons & Illustrations',
    shortDescription: 'Sample vector icon and abstract geometry pack designed for minimal dark interfaces.',
    fullDescription:
      'Sample listing representing the Graphics, Icons & Illustrations category. Final icon count, SVG formats, and creator licence documentation will be populated before public sales.',
    basePriceUsd: 24,
    manualPrices: { PKR: 6500 },
    licences: [
      { type: 'Personal Use', priceMultiplier: 1, summary: 'Single personal project.' },
      { type: 'Commercial Use', priceMultiplier: 1.5, summary: 'Single commercial app or website.' },
    ],
    fileFormat: 'SVG / PNG (to be confirmed on release)',
    compatibility: 'Web, Figma, Illustrator, Affinity',
    includedFiles: ['Editable vector sheet (sample placeholder)', 'Usage guidelines'],
    systemRequirements: 'None for PNG; SVG-capable editor for customization',
    updatePolicy: 'Paid Upgrades',
    deliveryMethod: 'WhatsApp File or Link',
    availabilityStatus: 'Sample / Demo Listing',
    creatorRights: 'Sample MONTRILOGE listing — pending verified creator/studio assets.',
    visualAccent: '#9996A2',
    visualStyle: 'monolith',
    faqs: [
      {
        question: 'Can I request a custom icon set instead?',
        answer: 'Yes. Submit a guided Project Brief on the Contact page for an individual quotation.',
      },
    ],
  },
  {
    id: 'prd-sample-social-pack',
    sku: 'MTL-SOC-004',
    slug: 'sample-editorial-social-templates',
    name: 'Minimal Editorial Social Deck',
    category: 'Social Media Templates',
    shortDescription: 'Sample carousel, launch announcement, and story framing templates for brand channels.',
    fullDescription:
      'Sample catalog item demonstrating the Social Media Templates category with multi-currency display and WhatsApp ordering.',
    basePriceUsd: 19,
    manualPrices: { PKR: 5200 },
    licences: [
      { type: 'Personal Use', priceMultiplier: 1, summary: 'Single personal creator account.' },
      { type: 'Commercial Use', priceMultiplier: 1.6, summary: 'Single business brand across social channels.' },
    ],
    fileFormat: 'To be confirmed prior to release',
    compatibility: 'Instagram, X, Threads, LinkedIn aspect ratios',
    includedFiles: ['Feed & carousel frame specs (sample)', 'Typography sizing sheet'],
    systemRequirements: 'Standard browser or compatible layout tool',
    updatePolicy: 'No Included Updates',
    deliveryMethod: 'WhatsApp File or Link',
    availabilityStatus: 'Sample / Demo Listing',
    creatorRights: 'Sample MONTRILOGE listing — replace before accepting live orders.',
    visualAccent: '#287BFF',
    visualStyle: 'frames',
    faqs: [
      {
        question: 'Are font files bundled?',
        answer: 'No commercial font binaries are redistributed without verified licences; open web font pairings are documented instead.',
      },
    ],
  },
  {
    id: 'prd-sample-launch-guide',
    sku: 'MTL-EBK-005',
    slug: 'sample-digital-launch-handbook',
    name: 'Digital Product Launch Architecture Guide',
    category: 'E-books & Digital Guides',
    shortDescription: 'Sample practical handbook covering scoping, visual systems, SEO foundations, and launch QA.',
    fullDescription:
      'Sample catalog entry illustrating digital publications, update policies, and single-user reading licence options.',
    basePriceUsd: 15,
    manualPrices: { PKR: 4200 },
    licences: [
      { type: 'Personal Use', priceMultiplier: 1, summary: 'Single reader licence; redistribution prohibited.' },
    ],
    fileFormat: 'PDF (sample listing — pending finalized manuscript)',
    compatibility: 'Desktop, tablet, and mobile PDF readers',
    includedFiles: ['Handbook PDF (sample placeholder)', 'Launch checklist appendix'],
    systemRequirements: 'Any standard PDF viewer',
    updatePolicy: 'Lifetime Updates',
    deliveryMethod: 'Secure Download Link',
    availabilityStatus: 'Sample / Demo Listing',
    creatorRights: 'Sample MONTRILOGE listing — awaiting finalized manuscript.',
    visualAccent: '#C0B9CC',
    visualStyle: 'editorial',
    faqs: [
      {
        question: 'May I share this PDF with my team or publicly?',
        answer: 'Personal Use licences cover one reader unless an organizational licence is agreed separately.',
      },
    ],
  },
  {
    id: 'prd-sample-mobile-kit',
    sku: 'MTL-APP-006',
    slug: 'sample-mobile-commerce-starter',
    name: 'Mobile Showcase App UI Blueprint',
    category: 'App Templates',
    shortDescription: 'Sample mobile-first screen architecture for product catalogs, profiles, and saved lists.',
    fullDescription:
      'Sample entry representing the App Templates category. Actual repository or design files are attached only after verification and launch preparation.',
    basePriceUsd: 59,
    manualPrices: { PKR: 16200 },
    licences: [
      { type: 'Personal Use', priceMultiplier: 1, summary: 'Single personal prototype or study.' },
      { type: 'Commercial Use', priceMultiplier: 1.8, summary: 'One commercial application build.' },
    ],
    fileFormat: 'To be confirmed (mobile source/design archive)',
    compatibility: 'Android & iOS responsive aspect ratios',
    includedFiles: ['Screen map and component blueprint (sample)'],
    systemRequirements: 'Dependent on final framework confirmed before release',
    updatePolicy: 'Limited-Period Updates (12 Months)',
    deliveryMethod: 'WhatsApp File or Link',
    availabilityStatus: 'Sample / Demo Listing',
    creatorRights: 'Sample MONTRILOGE listing — pending verified app deliverables.',
    visualAccent: '#287BFF',
    visualStyle: 'mobile',
    faqs: [
      {
        question: 'Does this include backend hosting?',
        answer: 'No. Hosting, database, and store account fees remain separate and managed by the buyer.',
      },
    ],
  },
  {
    id: 'prd-sample-seo-script',
    sku: 'MTL-SCR-007',
    slug: 'sample-seo-meta-audit-utility',
    name: 'Static SEO & Meta Audit Script',
    category: 'Software, Scripts & Plugins',
    shortDescription: 'Sample lightweight CLI utility spec for checking titles, descriptions, alt text, and sitemap URLs.',
    fullDescription:
      'Sample listing in the Software, Scripts & Plugins category demonstrating technical specs and update disclosures.',
    basePriceUsd: 29,
    manualPrices: { PKR: 7900 },
    licences: [
      { type: 'Personal Use', priceMultiplier: 1, summary: 'Use on your own personal projects.' },
      { type: 'Commercial Use', priceMultiplier: 1.7, summary: 'Internal agency or commercial website audits.' },
    ],
    fileFormat: 'TypeScript / Node.js script (sample placeholder)',
    compatibility: 'Node.js LTS on macOS, Linux, or Windows',
    includedFiles: ['Script bundle (sample)', 'README usage instructions'],
    systemRequirements: 'Node.js 20+',
    updatePolicy: 'Limited-Period Updates (12 Months)',
    deliveryMethod: 'Secure Download Link',
    availabilityStatus: 'Sample / Demo Listing',
    creatorRights: 'Sample MONTRILOGE listing — pending verified release build.',
    visualAccent: '#9996A2',
    visualStyle: 'terminal',
    faqs: [
      {
        question: 'Does this send my site data anywhere?',
        answer: 'No external telemetry is intended; verify exact source behavior upon final package delivery.',
      },
    ],
  },
  {
    id: 'prd-sample-project-planner',
    sku: 'MTL-PLN-008',
    slug: 'sample-client-project-planner',
    name: 'Digital Studio Project Workspace Planner',
    category: 'Digital Planners & Productivity Tools',
    shortDescription: 'Sample structured planner covering client briefs, scope milestones, delivery stages, and QA checks.',
    fullDescription:
      'Sample catalog item illustrating productivity planners and workflow templates available for manual inquiry.',
    basePriceUsd: 18,
    manualPrices: { PKR: 4900 },
    licences: [
      { type: 'Personal Use', priceMultiplier: 1, summary: 'Single freelancer or individual workspace.' },
      { type: 'Commercial Use', priceMultiplier: 1.5, summary: 'Small studio internal team workflow.' },
    ],
    fileFormat: 'PDF / Structured template notes (sample)',
    compatibility: 'Standard PDF / workspace apps',
    includedFiles: ['Brief intake sheet (sample)', 'Milestone review checklist'],
    systemRequirements: 'None beyond standard document reader',
    updatePolicy: 'No Included Updates',
    deliveryMethod: 'WhatsApp File or Link',
    availabilityStatus: 'Sample / Demo Listing',
    creatorRights: 'Sample MONTRILOGE listing — pending verified template upload.',
    visualAccent: '#C0B9CC',
    visualStyle: 'compass',
    faqs: [
      {
        question: 'How do I confirm final format and price?',
        answer: 'Click Order via WhatsApp to start an inquiry; availability and exact payment terms are confirmed manually.',
      },
    ],
  },
];

export function getProductBySlug(slug: string): DigitalProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): DigitalProduct | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
