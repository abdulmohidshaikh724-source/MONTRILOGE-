export type ServiceAvailability = 'Available Now' | 'By Scope Review' | 'Planned Capability';

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  availability: ServiceAvailability;
  featured: boolean;
  summary: string;
  overview: string;
  problemsSolved: string[];
  deliverables: string[];
  suitableClients: string[];
  approach: { step: string; detail: string }[];
  relatedProjectSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-3d-web',
    slug: '3d-website-development',
    index: '01',
    title: '3D Website Development',
    shortTitle: '3D Websites',
    availability: 'Available Now',
    featured: true,
    summary:
      'Interactive WebGL and Three.js websites built to showcase products, environments, and brand narratives with smooth performance.',
    overview:
      'We engineer browser-based 3D websites that pair art-directed lighting, camera choreography, and real-time interaction with practical load times and responsive mobile fallbacks.',
    problemsSolved: [
      'Flat product pages that fail to communicate physical depth, silhouette, or craftsmanship.',
      'Heavy 3D concepts that stutter on everyday laptops or crash on mobile browsers.',
      'Showcase sites that look impressive visually but lose clear navigation and conversion flow.',
    ],
    deliverables: [
      'Interactive Three.js / WebGL scene architecture',
      'Optimized 3D asset integration and lighting setup',
      'Pointer and touch-responsive camera controls',
      'Reduced-motion and lower-power device fallbacks',
      'Responsive UI framing and performance tuning',
    ],
    suitableClients: ['Product brands', 'Luxury retail', 'Startups launching flagship releases', 'Creative studios'],
    approach: [
      { step: 'Creative Direction', detail: 'Define the focal 3D object, camera angles, lighting mood, and fallback states.' },
      { step: 'Prototyping', detail: 'Validate interactive scene performance across desktop and mobile hardware tiers.' },
      { step: 'Production Build', detail: 'Integrate the scene into a fast, accessible web architecture with clear user journeys.' },
    ],
    relatedProjectSlugs: ['aurel-form-01'],
    faqs: [
      {
        question: 'Will a 3D website work smoothly on phones?',
        answer: 'Yes. We design adaptive quality tiers and lightweight fallbacks so mobile visitors get smooth navigation without draining device memory.',
      },
      {
        question: 'Is pricing fixed for 3D projects?',
        answer: 'No. Every 3D website is quoted individually based on scene complexity, model availability, interactivity, and timeline.',
      },
    ],
  },
  {
    id: 'srv-standard-web',
    slug: 'standard-website-development',
    index: '02',
    title: 'Standard Website Development',
    shortTitle: 'Standard Websites',
    availability: 'Available Now',
    featured: true,
    summary:
      'Responsive marketing, portfolio, and corporate websites designed for clarity, speed, search readiness, and direct customer inquiries.',
    overview:
      'We build clean, custom-coded websites for businesses, personal brands, and organizations that need reliable presentation without bloated templates.',
    problemsSolved: [
      'Generic template layouts that blend in with competitors.',
      'Slow, cluttered pages that lose visitors on mobile devices.',
      'Missing SEO structure, social previews, and accessible navigation.',
    ],
    deliverables: [
      'Custom responsive frontend architecture',
      'Structured content hierarchy and clear calls to action',
      'Technical SEO metadata, OpenGraph, and sitemap setup',
      'Direct WhatsApp and email inquiry flows',
      'Cross-device and keyboard accessibility verification',
    ],
    suitableClients: ['Small and medium businesses', 'Personal brands', 'Founders', 'Enterprises'],
    approach: [
      { step: 'Structure & Copy Alignment', detail: 'Map pages, navigation, and visitor goals before design begins.' },
      { step: 'Visual System', detail: 'Establish typography, spacing, and responsive grid rules tailored to your brand.' },
      { step: 'Build & QA', detail: 'Implement semantic markup, SEO foundations, and responsive testing across screen sizes.' },
    ],
    relatedProjectSlugs: ['noire-parfums', 'sift-search'],
    faqs: [
      {
        question: 'Can I update content later?',
        answer: 'Sites are structured cleanly in editable data files so updates can be applied smoothly via code edits or future CMS integration.',
      },
    ],
  },
  {
    id: 'srv-mobile-apps',
    slug: 'mobile-application-development',
    index: '03',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    availability: 'By Scope Review',
    featured: true,
    summary:
      'Mobile-first application design and development for Android and cross-platform experiences focused on thumb-friendly usability.',
    overview:
      'From interactive mobile prototypes to production application builds, we scope each mobile project transparently around required platform targets, backend needs, and device features.',
    problemsSolved: [
      'Desktop-first interfaces squeezed awkwardly onto phone screens.',
      'Complex workflows requiring clear offline states, caching, or native navigation.',
      'Unclear launch roadmaps before committing to full cross-platform engineering.',
    ],
    deliverables: [
      'Mobile UX architecture and screen flow mapping',
      'Interactive mobile UI builds or cross-platform app code',
      'API integration and authentication scaffolding where required',
      'Device responsiveness and touch-target verification',
    ],
    suitableClients: ['Startups', 'Consumer product teams', 'E-commerce businesses', 'Service providers'],
    approach: [
      { step: 'Scope Definition', detail: 'Confirm target platforms (Android, iOS, or PWA), core features, and backend needs.' },
      { step: 'Interactive Prototyping', detail: 'Validate touch navigation and key screens on real smartphone aspect ratios.' },
      { step: 'Engineering & Handoff', detail: 'Build, test, and document deployment steps for your release channel.' },
    ],
    relatedProjectSlugs: ['bitemate-mobile'],
    faqs: [
      {
        question: 'Do you handle app store publishing?',
        answer: 'We prepare builds and documentation; store account ownership and final submissions remain under your organization account.',
      },
    ],
  },
  {
    id: 'srv-ui-ux',
    slug: 'ui-ux-design',
    index: '04',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    availability: 'Available Now',
    featured: true,
    summary:
      'Thoughtful interface systems, user journeys, wireframes, and high-contrast visual designs built for legibility and confidence.',
    overview:
      'Every product starts with clear spatial hierarchy, accessible typography, and purposeful interactions. We craft complete interface systems ready for clean engineering handoff.',
    problemsSolved: [
      'Confusing navigation that increases bounce rates and support questions.',
      'Inconsistent buttons, spacing, and typography across product screens.',
      'Low contrast or poor mobile ergonomics excluding users.',
    ],
    deliverables: [
      'Information architecture and user flow diagrams',
      'Design system tokens (color, type scale, spacing, states)',
      'Desktop, tablet, and mobile interface layouts',
      'Interactive prototypes and accessibility review notes',
    ],
    suitableClients: ['SaaS teams', 'Startups', 'Agencies', 'Digital product creators'],
    approach: [
      { step: 'Audit & Framing', detail: 'Review existing friction points and define primary user tasks.' },
      { step: 'System Design', detail: 'Create repeatable components with clear hover, focus, loading, and error states.' },
      { step: 'Validation', detail: 'Refine hierarchy and responsive behavior before development starts.' },
    ],
    relatedProjectSlugs: ['noire-parfums', 'sift-search', 'aurel-form-01'],
    faqs: [
      {
        question: 'Can you redesign an existing product?',
        answer: 'Yes. We can audit an active website or app and rebuild its visual and UX system while preserving working functionality.',
      },
    ],
  },
  {
    id: 'srv-ecommerce',
    slug: 'ecommerce-development',
    index: '05',
    title: 'E-commerce Development',
    shortTitle: 'E-commerce',
    availability: 'Available Now',
    featured: true,
    summary:
      'Digital and physical storefronts built around crisp product presentation, clean category filtering, currency clarity, and trustworthy order flows.',
    overview:
      'We build custom online stores tailored to how you actually sell—whether manual WhatsApp order verification, digital licensing workflows, or future payment-gateway integration.',
    problemsSolved: [
      'Cluttered storefronts that undermine product value.',
      'Unclear pricing, licensing, refund, or delivery details.',
      'Rigid checkout flows that do not fit regional payment habits.',
    ],
    deliverables: [
      'Catalog architecture with categories and filtering',
      'Detailed product pages with preview galleries and variants',
      'Multi-currency display with clear disclosure notes',
      'WhatsApp manual ordering or scoped gateway readiness',
      'Customer account and order-tracking integration where required',
    ],
    suitableClients: ['Independent brands', 'Digital product sellers', 'Boutique retailers', 'Growing e-commerce teams'],
    approach: [
      { step: 'Commerce Model', detail: 'Align catalog structure, order statuses, fulfillment, and policy requirements.' },
      { step: 'Storefront Craft', detail: 'Design clean product cards and frictionless browsing across mobile and desktop.' },
      { step: 'Integration & Checks', detail: 'Connect real authentication, database records, and order handoff links.' },
    ],
    relatedProjectSlugs: ['noire-parfums'],
    faqs: [
      {
        question: 'Do you support manual payment workflows like WhatsApp ordering?',
        answer: 'Yes. We regularly design transparent manual confirmation workflows alongside architecture prepared for future payment providers.',
      },
    ],
  },
  {
    id: 'srv-web-app',
    slug: 'web-application-development',
    index: '06',
    title: 'Web Application Development',
    shortTitle: 'Web Apps',
    availability: 'Available Now',
    featured: true,
    summary:
      'Interactive browser-based tools, customer portals, search experiences, and stateful single-page applications built in modern TypeScript.',
    overview:
      'We architect maintainable web applications featuring clean state management, responsive dashboards, authentication gates, and strict data validation.',
    problemsSolved: [
      'Manual spreadsheets and disconnected workflows slowing down teams.',
      'Brittle prototypes that break under real user accounts and edge cases.',
      'Poor loading, empty, and error feedback.',
    ],
    deliverables: [
      'TypeScript React / modern frontend architecture',
      'Client-side routing and protected customer views',
      'Authentication and persistent database wiring',
      'Defensive validation, error boundaries, and state feedback',
    ],
    suitableClients: ['Startups', 'Internal operations teams', 'Online platforms', 'Founders building MVPs'],
    approach: [
      { step: 'Architecture', detail: 'Select data models, auth rules, and maintainable component boundaries.' },
      { step: 'Iterative Build', detail: 'Deliver working flows with realistic loading, empty, and error handling.' },
      { step: 'Verification', detail: 'Audit security boundaries, responsiveness, and deployment steps.' },
    ],
    relatedProjectSlugs: ['sift-search'],
    faqs: [
      {
        question: 'Do you use real databases and authentication?',
        answer: 'Yes, when your project requires persistence and accounts, we wire real services like Firebase or your chosen backend—never mock auth.',
      },
    ],
  },
  {
    id: 'srv-custom-software',
    slug: 'custom-software-development',
    index: '07',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    availability: 'By Scope Review',
    featured: false,
    summary:
      'Tailored business tooling, workflow utilities, and bespoke software systems scoped cleanly around real operational requirements.',
    overview:
      'When off-the-shelf software forces awkward compromises, we scope and build focused custom solutions designed around your team’s actual processes.',
    problemsSolved: [
      'Paying for oversized software suites when you only need a focused workflow.',
      'Data trapped across incompatible tools.',
      'Lack of maintainability and clear ownership of business logic.',
    ],
    deliverables: [
      'Technical discovery specification',
      'Modular source codebase with documentation',
      'Validation, security, and environment variable setup guide',
    ],
    suitableClients: ['Operations teams', 'Agencies', 'Enterprises', 'Specialized businesses'],
    approach: [
      { step: 'Discovery', detail: 'Document inputs, outputs, roles, and integration constraints.' },
      { step: 'Scoped Build', detail: 'Deliver modular milestones with clear review checkpoints.' },
      { step: 'Documentation', detail: 'Provide clear deployment and maintenance instructions.' },
    ],
    relatedProjectSlugs: ['sift-search'],
    faqs: [
      {
        question: 'How is custom software quoted?',
        answer: 'Every build is quoted individually following a requirements brief covering integrations, users, and delivery scope.',
      },
    ],
  },
  {
    id: 'srv-branding',
    slug: 'branding-and-logo-design',
    index: '08',
    title: 'Branding and Logo Design',
    shortTitle: 'Branding & Identity',
    availability: 'Available Now',
    featured: false,
    summary:
      'Distinctive visual identities, typographic direction, monochrome systems, and cohesive brand guidelines ready for digital and print use.',
    overview:
      'Strong digital products rest on unmistakable visual foundations. We develop disciplined brand identities built around clarity, contrast, and long-term consistency.',
    problemsSolved: [
      'Inconsistent visual presence across web, social channels, and product UI.',
      'Generic logos that lose legibility at small digital sizes.',
      'Undefined color palettes and typography causing ad-hoc design decisions.',
    ],
    deliverables: [
      'Primary logo / monogram concepts and refinements',
      'Color system with dark/light usage notes',
      'Typography pairing guidelines',
      'Social profile and presentation templates where scoped',
    ],
    suitableClients: ['New ventures', 'Personal brands', 'Rebranding businesses', 'Digital stores'],
    approach: [
      { step: 'Positioning', detail: 'Clarify audience, tone, and visual boundaries.' },
      { step: 'Identity Craft', detail: 'Develop crisp geometric or typographic marks built for real scalability.' },
      { step: 'Guidelines', detail: 'Package finalized assets and usage rules.' },
    ],
    relatedProjectSlugs: ['noire-parfums', 'aurel-form-01'],
    faqs: [
      {
        question: 'Are source files delivered upon completion?',
        answer: 'Yes, finalized vector and raster assets agreed in your project brief are delivered after final verification.',
      },
    ],
  },
  {
    id: 'srv-maintenance',
    slug: 'website-maintenance',
    index: '09',
    title: 'Website Maintenance',
    shortTitle: 'Maintenance',
    availability: 'Available Now',
    featured: false,
    summary:
      'Ongoing updates, content refinements, broken-link checks, security hygiene, and performance tuning for launched websites.',
    overview:
      'Launching is the starting line. We provide scoped maintenance to keep existing sites reliable, updated, and aligned with evolving product offerings.',
    problemsSolved: [
      'Outdated pages, stale product catalogs, or broken external links.',
      'Dependency drift and accumulating visual bugs after browser updates.',
      'No reliable technical partner for small timely revisions.',
    ],
    deliverables: [
      'Scoped content and layout updates',
      'Dependency and build-health reviews',
      'SEO metadata and broken-link audits',
      'Performance and mobile compatibility checks',
    ],
    suitableClients: ['Active businesses', 'E-commerce stores', 'Portfolio owners', 'Startups'],
    approach: [
      { step: 'Health Check', detail: 'Inspect current codebase, hosting setup, and priority issues.' },
      { step: 'Update Cycle', detail: 'Apply changes cleanly and verify builds before redeployment.' },
      { step: 'Clear Reporting', detail: 'Summarize completed changes plainly via WhatsApp or email.' },
    ],
    relatedProjectSlugs: [],
    faqs: [
      {
        question: 'Can you maintain a site MONTRILOGE did not originally build?',
        answer: 'Often yes—subject to a quick repository and hosting review before quoting.',
      },
    ],
  },
  {
    id: 'srv-ai-solutions',
    slug: 'ai-powered-solutions',
    index: '10',
    title: 'AI-Powered Solutions',
    shortTitle: 'AI Solutions',
    availability: 'By Scope Review',
    featured: false,
    summary:
      'Practical integrations of search, summarization, structured extraction, and browser-based intelligence where they solve a clear user problem.',
    overview:
      'We avoid hype-driven chatbots. When automation or model integration creates genuine time savings or clarity, we architect safe, server-proxied or in-browser solutions with honest limitations.',
    problemsSolved: [
      'Information overload across large documents or web research.',
      'Repetitive classification and triage tasks.',
      'Unsafe client-side API key exposure in rushed prototypes.',
    ],
    deliverables: [
      'Use-case scoping and cost/latency assessment',
      'Server-side proxied API integrations (no exposed secrets)',
      'Clear fallback and error handling when upstream services fail',
    ],
    suitableClients: ['Research tools', 'SaaS startups', 'Content teams', 'Digital utilities'],
    approach: [
      { step: 'Feasibility Audit', detail: 'Confirm whether AI adds measurable value over deterministic code.' },
      { step: 'Safe Integration', detail: 'Keep credentials server-side and validate all model inputs/outputs.' },
      { step: 'Honest Evaluation', detail: 'Test failure states, rate limits, and user review safeguards.' },
    ],
    relatedProjectSlugs: ['sift-search'],
    faqs: [
      {
        question: 'Do you expose API keys in the browser?',
        answer: 'Never. Private API keys stay strictly in server-side environment variables.',
      },
    ],
  },
  {
    id: 'srv-interactive-3d',
    slug: 'interactive-3d-experiences',
    index: '11',
    title: 'Interactive 3D Experiences',
    shortTitle: 'Interactive 3D',
    availability: 'By Scope Review',
    featured: false,
    summary:
      'Focused product configurators, spatial viewers, and sculptural WebGL moments crafted for tactile exploration on web and mobile.',
    overview:
      'Beyond full 3D websites, we build embeddable interactive 3D modules for hero banners, product detail views, and exhibition showcases.',
    problemsSolved: [
      'Static imagery unable to show finishes, geometry, or angles.',
      'Overbuilt 3D scenes that distract from core product messaging.',
    ],
    deliverables: [
      'Standalone interactive Three.js / WebGL viewer components',
      'Lighting, material, and orbit/pointer tuning',
      'Performance budgets and reduced-motion fallbacks',
    ],
    suitableClients: ['Hardware brands', 'Footwear & fashion concepts', 'Architecture & design studios'],
    approach: [
      { step: 'Object Study', detail: 'Define geometry budget, PBR materials, and key viewing angles.' },
      { step: 'Interaction Tuning', detail: 'Calibrate pointer drag, touch response, and inertia.' },
      { step: 'Embed & Verify', detail: 'Test memory usage, resize behavior, and non-WebGL fallbacks.' },
    ],
    relatedProjectSlugs: ['aurel-form-01'],
    faqs: [
      {
        question: 'Can this be embedded inside an existing website?',
        answer: 'Yes. Viewers can be delivered as isolated React or TypeScript components.',
      },
    ],
  },
  {
    id: 'srv-api-backend',
    slug: 'api-and-backend-development',
    index: '12',
    title: 'API and Backend Development',
    shortTitle: 'API & Backend',
    availability: 'By Scope Review',
    featured: false,
    summary:
      'Structured server routes, database modeling, authentication checks, security rules, and clean API integrations.',
    overview:
      'We build dependable backend foundations including Express APIs, Firestore schema and security rules, authentication verification, and third-party integration layers.',
    problemsSolved: [
      'Frontend-only apps pretending to enforce security or order authorization.',
      'Unvalidated inputs and leaky database permissions.',
      'Fragile third-party API integrations with poor error handling.',
    ],
    deliverables: [
      'Data model and schema blueprint',
      'Security rules or server-side authorization middleware',
      'Input validation and safe error messaging',
      'Environment variable documentation and deployment notes',
    ],
    suitableClients: ['Web app founders', 'Marketplaces', 'E-commerce teams'],
    approach: [
      { step: 'Security & Data Model', detail: 'Map ownership boundaries, validation rules, and immutable fields first.' },
      { step: 'Implementation', detail: 'Write minimal, auditable endpoints and security policies.' },
      { step: 'Verification', detail: 'Review against common spoofing, escalation, and injection scenarios.' },
    ],
    relatedProjectSlugs: [],
    faqs: [
      {
        question: 'Do you commit secrets to repositories?',
        answer: 'No. Secrets are always configured via runtime environment variables.',
      },
    ],
  },
  {
    id: 'srv-game-dev',
    slug: 'game-development',
    index: '13',
    title: 'Game Development',
    shortTitle: 'Game Development',
    availability: 'Planned Capability',
    featured: false,
    summary:
      'Exploratory capability focused on lightweight browser-based interactive experiences and prototypes. Not currently offered as full commercial studio production.',
    overview:
      'MONTRILOGE lists game development honestly as a planned capability. While we build interactive 3D scenes and browser mechanics today, full-scale commercial game production is slated for future expansion.',
    problemsSolved: [
      'Small interactive campaign experiences or playable browser concepts (by early discussion only).',
    ],
    deliverables: [
      'Early feasibility discussion and prototype scoping only at this stage',
    ],
    suitableClients: ['Early-stage concept inquiries', 'Brands exploring small browser mini-experiences'],
    approach: [
      { step: 'Honest Scoping', detail: 'Confirm whether your idea fits a lightweight browser prototype or requires a dedicated game studio.' },
    ],
    relatedProjectSlugs: [],
    faqs: [
      {
        question: 'Is full commercial game development active right now?',
        answer: 'No. This is clearly marked as a planned capability. Reach out only if you are exploring an early lightweight browser concept.',
      },
    ],
  },
  {
    id: 'srv-other-solutions',
    slug: 'digital-products-and-solutions',
    index: '14',
    title: 'Other Digital Products & Technology Solutions',
    shortTitle: 'Custom Solutions',
    availability: 'By Scope Review',
    featured: false,
    summary:
      'Custom templates, design asset packs, launch tooling, and hybrid digital initiatives that sit between agency builds and ready-made products.',
    overview:
      'If your objective blends creative direction, product engineering, and custom digital deliverables, send a concise brief and we will confirm honestly whether MONTRILOGE is the right fit.',
    problemsSolved: [
      'Unique digital ideas that do not fit neatly into a single category.',
      'Combining a custom website with tailored internal assets or templates.',
    ],
    deliverables: [
      'Custom-scoped based on project requirements brief',
    ],
    suitableClients: ['Entrepreneurs', 'Creators', 'International organizations', 'Product teams'],
    approach: [
      { step: 'Brief Review', detail: 'Clarify objectives, constraints, budget expectations, and desired timeline.' },
      { step: 'Individual Quotation', detail: 'Provide a clear, written scope and delivery plan if aligned.' },
    ],
    relatedProjectSlugs: [],
    faqs: [
      {
        question: 'How do I start a custom inquiry?',
        answer: 'Use the guided Project Brief on our Contact page to prepare a prefilled WhatsApp or email message.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
