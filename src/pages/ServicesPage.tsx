import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceAvailability } from '../data/services';
import { useSeo } from '../hooks/useSeo';

const FILTERS: ('All' | ServiceAvailability)[] = [
  'All',
  'Available Now',
  'By Scope Review',
  'Planned Capability',
];

export function ServicesPage() {
  useSeo({
    title: 'Services',
    description:
      'Explore 14 MONTRILOGE digital technology and creative services—clearly marked as Available Now, By Scope Review, or Planned Capability.',
  });

  const [filter, setFilter] = useState<'All' | ServiceAvailability>('All');
  const filtered = filter === 'All' ? SERVICES : SERVICES.filter((s) => s.availability === filter);

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24">
      <div className="max-w-3xl mb-10">
        <p className="text-xs text-[#9996A2] mb-3">Studio Services</p>
        <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-5">
          Tailored digital capabilities. Individual quotations.
        </h1>
        <p className="text-base text-[#9996A2] leading-relaxed">
          We do not offer fixed one-size-fits-all packages. Each project is scoped and quoted
          individually according to your objectives, complexity, and timeline.
        </p>
      </div>

      {/* Interactive segmented filter */}
      <div
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#17191E] border border-white/10 mb-10"
        role="tablist"
        aria-label="Filter services by availability"
      >
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
            className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filter === item
                ? 'bg-[#287BFF] text-white'
                : 'text-[#9996A2] hover:text-white'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((service) => (
          <Link
            key={service.id}
            to={`/services/${service.slug}`}
            className="group p-7 border border-white/10 bg-[#121419] hover:border-[#287BFF]/60 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 text-xs text-[#9996A2] mb-5">
                <span className="font-mono tabular-nums">{service.index}</span>
                <span>{service.availability}</span>
              </div>
              <h2 className="text-xl font-semibold text-white group-hover:text-[#287BFF] transition-colors mb-3">
                {service.title}
              </h2>
              <p className="text-sm text-[#9996A2] leading-relaxed">{service.summary}</p>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 text-xs text-[#D0D1D0] group-hover:text-white">
              <span>Inspect deliverables</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
