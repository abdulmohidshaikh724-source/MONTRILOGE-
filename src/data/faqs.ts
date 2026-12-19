export interface FaqItem {
  category: 'General' | 'Services & Pricing' | 'Digital Store & Orders' | 'Accounts & Delivery' | 'Portfolio & Demos';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    category: 'General',
    question: 'What is MONTRILOGE?',
    answer:
      'MONTRILOGE is a digital technology and creative studio based in Pakistan serving clients worldwide. We design and engineer bespoke digital experiences—including 3D websites, web applications, mobile concepts, and brand systems—alongside a curated digital-products store.',
  },
  {
    category: 'General',
    question: 'How do I contact MONTRILOGE?',
    answer:
      'We keep communication direct and personal. Reach us via WhatsApp (+923313538623) or email (montriloge@gmail.com). There is no website contact form or ticket inbox—our guided Project Brief opens your selected app with a ready-to-send message.',
  },
  {
    category: 'Services & Pricing',
    question: 'Do you offer fixed service packages or universal pricing?',
    answer:
      'No. Every client project receives an individual quotation based on scope, deliverables, complexity, and desired timeline. Submit a brief via WhatsApp or email to start a scope review.',
  },
  {
    category: 'Services & Pricing',
    question: 'Are all 14 listed services active right now?',
    answer:
      'We distinguish clearly between services that are Available Now, By Scope Review, and Planned Capabilities (such as full commercial Game Development). Check each service detail page for its current status.',
  },
  {
    category: 'Digital Store & Orders',
    question: 'How does ordering a digital product work without an online payment gateway?',
    answer:
      'Browse the store, review the product details, licence, and indicative price, then sign in with Google and click "Order via WhatsApp". Your order inquiry is logged in your account as "Inquiry Started", and WhatsApp opens with a prefilled message for you to review and send. MONTRILOGE manually confirms availability, shares payment instructions, verifies payment, and then authorizes delivery.',
  },
  {
    category: 'Digital Store & Orders',
    question: 'Does changing the currency selector process payment in that currency?',
    answer:
      'No. The currency selector displays either manually specified currency prices or indicative reference conversions. Final payment currency and exact amount are always confirmed manually before you pay.',
  },
  {
    category: 'Digital Store & Orders',
    question: 'Are the current store listings live for immediate sale?',
    answer:
      'No. Initial catalog items are clearly marked as Sample / Demo Listings until finalized product archives, verified pricing, and creator licences are uploaded.',
  },
  {
    category: 'Accounts & Delivery',
    question: 'Why is Google Sign-In required to place an order?',
    answer:
      'Guests may freely browse the entire site and store. Signing in with Google links your order inquiries, saved wishlist, and future verified download entitlements privately to your verified account.',
  },
  {
    category: 'Accounts & Delivery',
    question: 'Are downloads protected automatically right now?',
    answer:
      'Database entitlement records are locked read-only so customers cannot grant themselves access. Automated expiring signed file URLs require connecting a dedicated private storage and signing backend (e.g., Firebase Storage or Cloudflare R2 with server-side signing) once live digital product files are uploaded. Until then, verified deliveries may also be sent manually via WhatsApp.',
  },
  {
    category: 'Portfolio & Demos',
    question: 'Are the portfolio projects real client launches or demonstrations?',
    answer:
      'AUREL — FORM 01, NOIRÉ PARFUMS, and Sift are live portfolio demonstration sites hosted on Netlify. BITEMATE is listed with its supplied link honestly marked as currently returning HTTP 404 until redeployed or replaced with screenshots/recordings. We do not invent client names, awards, or performance metrics.',
  },
];
