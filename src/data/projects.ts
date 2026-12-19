export interface PortfolioProject {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: '3D Website' | 'E-commerce Website' | 'Web Application' | 'Mobile Application';
  status: 'Live Demo' | 'Demo — Link Currently Offline (404)';
  liveUrl: string;
  embeddable: boolean;
  frameType: 'desktop-3d' | 'desktop' | 'phone';
  accentColor: string;
  tagline: string;
  overview: string;
  objectives: string[];
  features: string[];
  technologiesKnown: string[];
  whatIsInteractive: string[];
  limitationsAndNotes: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'prj-aurel',
    slug: 'aurel-form-01',
    index: '01',
    name: 'AUREL — FORM 01',
    category: '3D Website',
    status: 'Live Demo',
    liveUrl: 'https://aurel-demo02.netlify.app',
    embeddable: true,
    frameType: 'desktop-3d',
    accentColor: '#C8F135',
    tagline: 'Interactive 3D footwear showcase built as a contemporary luxury product demonstration.',
    overview:
      'AUREL FORM 01 is an interactive 3D website demonstration exploring contemporary luxury footwear presentation on the web. Visitors can inspect the product concept directly inside a dark editorial viewport.',
    objectives: [
      'Demonstrate how interactive 3D product staging elevates digital presentation over static photography.',
      'Pair bold geometric typography with dark studio contrast and crisp editorial navigation.',
      'Deliver a responsive browser experience accessible directly via a live link.',
    ],
    features: [
      'Interactive 3D footwear product concept showcase',
      'Dark studio editorial aesthetic with high-contrast typography',
      'Responsive desktop and mobile layout',
      'Live Netlify preview available for direct inspection',
    ],
    technologiesKnown: ['Interactive WebGL / 3D frontend (as presented in live demo)', 'Netlify hosting'],
    whatIsInteractive: [
      'The live preview link loads the actual hosted AUREL FORM 01 demonstration.',
      'Users can interact directly with the 3D scene and page navigation inside the frame or open it full screen.',
    ],
    limitationsAndNotes: [
      'AUREL FORM 01 is a portfolio demonstration and concept brand—not a live commercial footwear store.',
      'No real orders, inventory, or payments are processed inside the demo.',
    ],
  },
  {
    id: 'prj-noire',
    slug: 'noire-parfums',
    index: '02',
    name: 'NOIRÉ PARFUMS',
    category: 'E-commerce Website',
    status: 'Live Demo',
    liveUrl: 'https://noir-demo01.netlify.app',
    embeddable: true,
    frameType: 'desktop',
    accentColor: '#D4C5B4',
    tagline: 'Editorial luxury fragrance boutique demo featuring curated collections and a simulated shopping flow.',
    overview:
      'NOIRÉ PARFUMS is a fictional luxury fragrance boutique portfolio demonstration. It presents modern fragrance compositions, curated collections, refined editorial serif typography, and a simulated shopping experience.',
    objectives: [
      'Showcase refined e-commerce art direction using warm paper tones and balanced serif/sans typography.',
      'Demonstrate product discovery, collection browsing, and simulated bag/checkout flows.',
      'Keep the user journey calm, unhurried, and clearly structured on desktop and mobile.',
    ],
    features: [
      'Editorial fragrance storefront layout',
      'Curated collections and product browsing experience',
      'Simulated shopping experience and cart flow',
      'Live Netlify preview available for inspection',
    ],
    technologiesKnown: ['Modern responsive web bundle (Cormorant Garamond & DM Sans)', 'Netlify hosting'],
    whatIsInteractive: [
      'Collection browsing, product inspection, and the simulated cart/checkout flow inside the live demo.',
    ],
    limitationsAndNotes: [
      'Fictional portfolio demonstration brand—products, pricing, and checkout are simulated only.',
      'No real fragrance sales or payment processing occur on the demo URL.',
    ],
  },
  {
    id: 'prj-sift',
    slug: 'sift-search',
    index: '03',
    name: 'Sift — Search, Distilled',
    category: 'Web Application',
    status: 'Live Demo',
    liveUrl: 'https://sift-k.netlify.app',
    embeddable: true,
    frameType: 'desktop',
    accentColor: '#2D5E4F',
    tagline: 'Web application demonstration combining live web search, curated verified apps, and in-browser AI concepts.',
    overview:
      'Sift is a live web application demonstration focused on clean, distilled search. As described in its live deployment, it brings together live keyless web search, curated verified apps and websites, and privacy-focused in-browser capabilities.',
    objectives: [
      'Demonstrate a focused, distraction-free web application interface.',
      'Prioritize fast mobile-first usability with PWA-ready metadata.',
      'Communicate clear value propositions with restrained color and typography.',
    ],
    features: [
      'Focused search interface with clean result presentation',
      'Mobile web app metadata and viewport-fit support',
      'Privacy-oriented positioning with zero tracking narrative',
      'Live Netlify preview available for inspection',
    ],
    technologiesKnown: ['Responsive web application / PWA-ready metadata', 'Netlify hosting'],
    whatIsInteractive: [
      'Full interactive web application loaded directly from its live Netlify deployment.',
    ],
    limitationsAndNotes: [
      'Demonstration web application; third-party search availability depends on upstream keyless providers at runtime.',
      'No client metrics or production usage claims are asserted.',
    ],
  },
  {
    id: 'prj-bitemate',
    slug: 'bitemate-mobile',
    index: '04',
    name: 'BITEMATE',
    category: 'Mobile Application',
    status: 'Demo — Link Currently Offline (404)',
    liveUrl: 'https://bitemate-demo04.netlify.app',
    embeddable: false,
    frameType: 'phone',
    accentColor: '#287BFF',
    tagline: 'Mobile application showcase slot framed for realistic smartphone presentation.',
    overview:
      'BITEMATE was provided as the fourth portfolio link (`https://bitemate-demo04.netlify.app`). Upon live verification, that Netlify URL currently returns HTTP 404 Not Found. In accordance with MONTRILOGE transparency standards, it is framed honestly as awaiting deployment or media upload rather than showing a broken preview or fabricated app screens.',
    objectives: [
      'Reserve a dedicated smartphone-framed case study slot for the BITEMATE mobile application.',
      'Remain transparent about the current HTTP 404 status of the provided deployment link.',
      'Make it simple to attach real screenshots, recordings, APK notes, or a restored live URL.',
    ],
    features: [
      'Realistic smartphone showcase frame ready for live URL, screenshots, or recording',
      'Honest deployment verification status indicator',
      'Direct link to check when the Netlify deployment is restored',
    ],
    technologiesKnown: ['Not verified — deployment currently returns HTTP 404 and no APK/screenshots were supplied'],
    whatIsInteractive: [
      'You can check the supplied URL directly using the external link button.',
      'No simulated fake app screens are fabricated as a working product.',
    ],
    limitationsAndNotes: [
      'IMPORTANT: https://bitemate-demo04.netlify.app currently returns HTTP 404 Not Found on Netlify.',
      'Upload real BITEMATE screenshots, screen recordings, APK details, or redeploy the link to populate full visual media.',
    ],
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
