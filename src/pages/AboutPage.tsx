import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useSeo } from '../hooks/useSeo';

export function AboutPage() {
  useSeo({
    title: 'About MONTRILOGE',
    description:
      'Learn about MONTRILOGE—a digital technology and creative studio based in Pakistan focused on clarity, precision, and modern engineering.',
  });

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24">
      <div className="max-w-3xl mb-16">
        <p className="text-xs text-[#9996A2] mb-3">About Us</p>
        <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-6">
          Where Vision Becomes Reality.
        </h1>
        <p className="text-base sm:text-lg text-[#D0D1D0] leading-relaxed">
          {BRAND.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-16 border-b border-white/10">
        <div className="p-7 border border-white/10 bg-[#121419]">
          <p className="text-xs font-mono text-[#9996A2] mb-4">01</p>
          <h2 className="text-xl font-semibold text-white mb-3">Positioning</h2>
          <p className="text-sm text-[#9996A2] leading-relaxed">
            Restrained, modern, and reliable. We favor architectural typography, calm dark
            surfaces, and purposeful motion over short-lived visual trends.
          </p>
        </div>
        <div className="p-7 border border-white/10 bg-[#121419]">
          <p className="text-xs font-mono text-[#9996A2] mb-4">02</p>
          <h2 className="text-xl font-semibold text-white mb-3">Global Audience</h2>
          <p className="text-sm text-[#9996A2] leading-relaxed">
            Operating from Pakistan for startups, small and medium businesses, enterprises,
            personal brands, e-commerce sellers, and individuals internationally.
          </p>
        </div>
        <div className="p-7 border border-white/10 bg-[#121419]">
          <p className="text-xs font-mono text-[#9996A2] mb-4">03</p>
          <h2 className="text-xl font-semibold text-white mb-3">Honest Standards</h2>
          <p className="text-sm text-[#9996A2] leading-relaxed">
            No fabricated awards, invented client counts, or fake testimonials. Capabilities, demo
            statuses, and integration requirements are stated plainly.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-b border-white/10">
        <div className="lg:col-span-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
            Built to grow deliberately
          </h2>
          <p className="text-sm text-[#9996A2] leading-relaxed">
            Today, MONTRILOGE focuses on custom digital agency services and an expanding
            digital-products marketplace. Future plans remain cleanly separated from active
            offerings until ready to deliver.
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="text-white font-semibold mb-2">Active Focus</h3>
            <ul className="space-y-2 text-[#9996A2]">
              <li>Interactive 3D & standard websites</li>
              <li>Web applications & UI/UX systems</li>
              <li>E-commerce storefronts & branding</li>
              <li>Digital products marketplace foundation</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Planned Future Expansion</h3>
            <ul className="space-y-2 text-[#9996A2]">
              <li>Additional website languages</li>
              <li>MONTRILOGE branded physical goods</li>
              <li>Independent sub-brands & wholesale</li>
              <li>Additional online payment gateways</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pt-16 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold text-white mb-2">Explore our work or start a brief</h2>
          <p className="text-sm text-[#9996A2]">
            Direct inquiries via WhatsApp ({BRAND.whatsappNumber}) or {BRAND.email}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="px-5 py-2.5 text-sm border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors whitespace-nowrap shrink-0"
          >
            View Portfolio
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
