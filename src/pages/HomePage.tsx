import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { HeroScene3D } from '../components/HeroScene3D';
import { ProductVisual } from '../components/ProductVisual';
import { CurrencySelector } from '../components/CurrencySelector';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { SERVICES } from '../data/services';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { PRODUCTS } from '../data/products';
import { FAQS } from '../data/faqs';
import { resolveProductPrice } from '../lib/currency';
import { useCurrency } from '../contexts/CurrencyContext';
import { useSeo } from '../hooks/useSeo';

export function HomePage() {
  useSeo({
    title: 'MONTRILOGE — Beyond Digital. Beyond Ordinary.',
    description:
      'Digital technology and creative studio building interactive 3D websites, web applications, mobile apps, and curated digital products worldwide.',
  });

  const { currency } = useCurrency();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredServices = SERVICES.filter((s) => s.featured);
  const previewProducts = PRODUCTS.slice(0, 3);
  const homeFaqs = FAQS.slice(0, 5);

  return (
    <div>
      {/* 1. Hero Section — Split 2-column with interactive Three.js sculpture */}
      <section className="relative border-b border-white/10 subtle-grid-bg overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <p className="text-sm text-[#9996A2]">
              Digital Technology & Creative Studio · Based in Pakistan
            </p>
            <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
              Beyond Digital. <span className="chrome-text">Beyond Ordinary.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#9996A2] leading-relaxed max-w-[60ch]">
              {BRAND.secondaryStatement} We engineer interactive 3D websites, web applications,
              mobile experiences, and curated digital products with precision and restraint.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-white/20 text-[#D0D1D0] hover:border-white/40 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Portfolio</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-stretch">
            <div className="w-full h-full min-h-[340px] lg:min-h-[460px] border border-white/10 bg-[#0C0E13] relative">
              <HeroScene3D />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#9996A2]">
                <span>Interactive 3D Form</span>
                <span>Move pointer to orbit</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width foundation strip below split */}
        <div className="border-t border-white/10 bg-[#0B0D11]">
          <div className="max-w-[1280px] mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-white font-medium">Individual Quotations</p>
              <p className="text-xs text-[#9996A2] mt-1">Scoped per project, no fixed packages</p>
            </div>
            <div>
              <p className="text-white font-medium">Direct Communication</p>
              <p className="text-xs text-[#9996A2] mt-1">WhatsApp & email without ticket layers</p>
            </div>
            <div>
              <p className="text-white font-medium">Digital Products Store</p>
              <p className="text-xs text-[#9996A2] mt-1">Manual verification prior to delivery</p>
            </div>
            <div>
              <p className="text-white font-medium">Global Reach</p>
              <p className="text-xs text-[#9996A2] mt-1">Multi-currency display for worldwide clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle divider ribbon */}
      <div className="border-b border-white/10 overflow-hidden py-3 bg-[#090A0C]" aria-hidden="true">
        <div className="flex w-max animate-marquee text-xs tracking-[0.2em] text-[#55565F] uppercase whitespace-nowrap">
          <span className="mx-8">3D Web Engineering · Standard Websites · Web Applications · UI/UX Systems · E-Commerce · Brand Identity · Digital Products</span>
          <span className="mx-8">3D Web Engineering · Standard Websites · Web Applications · UI/UX Systems · E-Commerce · Brand Identity · Digital Products</span>
        </div>
      </div>

      {/* 2. Short Brand Introduction */}
      <section className="max-w-[1280px] mx-auto px-6 py-20 lg:py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
              Imagination paired with disciplined engineering
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="text-base sm:text-lg text-[#D0D1D0] leading-relaxed max-w-[68ch]">
              {BRAND.description}
            </p>
            <p className="text-sm text-[#9996A2] leading-relaxed max-w-[68ch]">
              We work with startups, growing businesses, enterprises, personal brands, and
              individuals worldwide—maintaining honest claims, clear project scoping, and reliable
              delivery across every engagement.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm text-[#287BFF] hover:underline pt-1"
            >
              <span>Read about MONTRILOGE</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Featured Services — Asymmetric Bento */}
      <section className="max-w-[1280px] mx-auto px-6 py-20 lg:py-24 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs text-[#9996A2] mb-2">Studio Capabilities</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white">Featured Services</h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm text-[#D0D1D0] hover:text-[#287BFF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all 14 services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((service, idx) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className={`group flex flex-col justify-between p-7 border border-white/10 bg-[#121419] hover:border-[#287BFF]/60 transition-colors ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-[#9996A2] mb-5 tabular-nums">
                  <span className="font-mono">{service.index}</span>
                  <span>{service.availability}</span>
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-[#287BFF] transition-colors mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-[#9996A2] leading-relaxed max-w-[60ch]">
                  {service.summary}
                </p>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-xs text-[#D0D1D0] group-hover:text-white">
                <span>View scope & details</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Selected Portfolio Projects */}
      <section className="max-w-[1280px] mx-auto px-6 py-20 lg:py-24 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs text-[#9996A2] mb-2">Demonstration Portfolio</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white">Selected Projects</h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-[#D0D1D0] hover:text-[#287BFF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open full portfolio</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group border border-white/10 bg-[#121419] flex flex-col justify-between p-7 hover:border-white/25 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#9996A2] mb-5">
                  <span className="font-mono tabular-nums">
                    {project.index} · {project.category}
                  </span>
                  <span className={project.embeddable ? 'text-[#D0D1D0]' : 'text-[#9996A2]'}>
                    {project.status}
                  </span>
                </div>
                <Link to={`/projects/${project.slug}`} className="block">
                  <h3 className="text-2xl font-semibold text-white group-hover:text-[#287BFF] transition-colors mb-3">
                    {project.name}
                  </h3>
                </Link>
                <p className="text-sm text-[#9996A2] leading-relaxed mb-6">{project.tagline}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10 text-xs">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#287BFF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Case Study & Preview</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#9996A2] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{project.embeddable ? 'Live Site' : 'Check URL'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Digital Products Marketplace Preview */}
      <section className="max-w-[1280px] mx-auto px-6 py-20 lg:py-24 border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs text-[#9996A2] mb-2">Sample Catalog Preview · Digital Only</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white">Digital Products Store</h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <CurrencySelector />
            <Link
              to="/store"
              className="inline-flex items-center gap-2 text-sm text-[#D0D1D0] hover:text-[#287BFF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse all categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <p className="text-xs text-[#9996A2] mb-8 max-w-2xl">
          All listings below are clearly marked sample entries until finalized digital files,
          licences, and prices are published. Final payment currency and amount are confirmed
          manually via WhatsApp before payment.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewProducts.map((product) => {
            const price = resolveProductPrice(product.basePriceUsd, currency, product.manualPrices);
            return (
              <Link
                key={product.id}
                to={`/store/${product.slug}`}
                className="group flex flex-col border border-white/10 bg-[#121419] hover:border-[#287BFF]/60 transition-colors"
              >
                <ProductVisual product={product} />
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <p className="text-xs text-[#9996A2] mb-2">
                      {product.category}
                    </p>
                    <h3 className="text-lg font-semibold text-white group-hover:text-[#287BFF] transition-colors mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#9996A2] leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-sm font-mono text-white tabular-nums">
                      {price.formatted}
                    </span>
                    <span className="text-xs text-[#9996A2]">
                      {price.isManual ? 'Listed' : 'Indicative'}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. Why Choose, Vision & Mission, Quality & How We Work */}
      <section className="max-w-[1280px] mx-auto px-6 py-20 lg:py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl font-semibold text-white">Vision, Mission & Commitment</h2>
            <p className="text-sm text-[#9996A2] leading-relaxed">
              Our vision is to build a digital technology studio recognized for clarity,
              craftsmanship, and dependable delivery rather than inflated claims. Every project is
              treated as an individual build with honest communication from initial brief through
              final handoff.
            </p>
            <div className="pt-2 space-y-4 border-t border-white/10">
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">Honest Scoping</h3>
                <p className="text-sm text-[#9996A2]">
                  We distinguish live capabilities from planned ones and never invent client
                  results, awards, or reviews.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">Accessible Craft</h3>
                <p className="text-sm text-[#9996A2]">
                  Performance budgets, reduced-motion support, keyboard navigation, and mobile
                  usability are built in from day one.
                </p>
              </div>
            </div>
            <Link
              to="/client-experience"
              className="inline-flex items-center gap-2 text-sm text-[#287BFF] hover:underline"
            >
              <span>Read how we work</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {[
              { step: '01', title: 'Project Brief', text: 'Share project type, goals, budget expectations, timeline, and reference links via WhatsApp or email.' },
              { step: '02', title: 'Scope Review & Individual Quote', text: 'We review feasibility honestly and provide a tailored quotation based on real deliverables.' },
              { step: '03', title: 'Design & Engineering', text: 'Iterative construction with responsive layouts, accessible UI, and transparent checkpoints.' },
              { step: '04', title: 'Verification & Delivery', text: 'Final quality review, handoff documentation, and agreed post-delivery support options.' },
            ].map((item) => (
              <div key={item.step} className="py-6 grid grid-cols-12 gap-4 items-baseline">
                <span className="col-span-2 text-xs font-mono text-[#9996A2] tabular-nums">
                  {item.step}
                </span>
                <div className="col-span-10">
                  <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-[#9996A2] leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Honest Testimonials Placeholder */}
      <section className="max-w-[1280px] mx-auto px-6 py-16 border-b border-white/10">
        <div className="p-8 border border-white/10 bg-[#121419] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs text-[#9996A2] mb-2">Client Feedback</p>
            <h2 className="text-xl font-semibold text-white mb-1">
              Verified testimonials will appear here
            </h2>
            <p className="text-sm text-[#9996A2] max-w-xl">
              MONTRILOGE does not publish fabricated reviews, fictional clients, or invented ratings.
              Verified client feedback will be added as engagements conclude with permission.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-sm text-[#D0D1D0] border border-white/20 px-5 py-2.5 hover:border-[#287BFF] transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            Inspect Live Demos
          </Link>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="max-w-[1280px] mx-auto px-6 py-20 lg:py-24 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 className="text-3xl font-semibold text-white">Frequently Asked Questions</h2>
          <Link to="/faqs" className="text-sm text-[#287BFF] hover:underline whitespace-nowrap shrink-0">
            See all FAQs
          </Link>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="text-base font-medium text-white group-hover:text-[#287BFF] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#9996A2] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-6 text-sm text-[#9996A2] leading-relaxed max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <section className="max-w-[1280px] mx-auto px-6 py-24 text-center">
        <p className="text-sm text-[#9996A2] mb-3">{BRAND.secondaryStatement}</p>
        <h2 className="text-3xl sm:text-5xl font-semibold text-white max-w-2xl mx-auto mb-6">
          Ready to shape your next digital project?
        </h2>
        <p className="text-sm sm:text-base text-[#9996A2] max-w-xl mx-auto mb-8 leading-relaxed">
          Complete a guided project brief to open WhatsApp or email with a structured message—no
          obligations, no automated sales sequences.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start a Project Brief</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={buildWhatsAppUrl('Hello MONTRILOGE, I would like to discuss a new project.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium border border-white/20 text-[#D0D1D0] hover:border-white/40 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
