import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/legal';
import { useSeo } from '../hooks/useSeo';

export function ClientExperiencePage() {
  useSeo({
    title: 'Client Experience',
    description:
      'How to start a project with MONTRILOGE, our development process, delivery stages, quality commitment, and client expectations.',
  });

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24 space-y-16">
      <div className="max-w-3xl">
        <p className="text-xs text-[#9996A2] mb-3">Client Experience</p>
        <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-5">
          Transparent from first brief to final handoff.
        </h1>
        <p className="text-base text-[#9996A2] leading-relaxed">
          Clear expectations save time on both sides. Here is how MONTRILOGE structures discovery,
          quotations, delivery stages, and ongoing transparency.
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-16 border-b border-white/10">
        {[
          {
            title: 'Why Choose MONTRILOGE',
            body: 'Focused craft in modern web engineering, interactive 3D presentation, and restrained visual design—backed by honest scope communication.',
          },
          {
            title: 'Vision & Mission',
            body: 'Build remarkable digital experiences without hollow hype, fake metrics, or opaque pricing packages.',
          },
          {
            title: 'Quality & Commitment',
            body: 'Responsive mobile usability, keyboard accessibility, reduced-motion compliance, and clear documentation accompany every delivery.',
          },
        ].map((card) => (
          <div key={card.title} className="p-7 border border-white/10 bg-[#121419]">
            <h2 className="text-lg font-semibold text-white mb-3">{card.title}</h2>
            <p className="text-sm text-[#9996A2] leading-relaxed">{card.body}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-semibold text-white mb-3">Development Process & Delivery Stages</h2>
          <p className="text-sm text-[#9996A2] leading-relaxed">
            Every engagement proceeds through agreed milestones before moving forward.
          </p>
        </div>
        <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
          {[
            ['01. Project Brief', 'Provide project type, budget information, core requirements, timeline, and reference links.'],
            ['02. Scope Review & Quote', 'We confirm feasibility and send a written individual quotation and milestone plan.'],
            ['03. Design & Build', 'Iterative development with clear staging previews and feedback checkpoints.'],
            ['04. QA & Delivery', 'Responsive, accessibility, and link verification followed by agreed handoff.'],
          ].map(([title, desc]) => (
            <div key={title} className="py-5">
              <h3 className="text-base font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-[#9996A2]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="p-7 border border-white/10 bg-[#121419] space-y-3">
          <h2 className="text-lg font-semibold text-white">Achievements & Testimonials</h2>
          <p className="text-sm text-[#9996A2] leading-relaxed">
            We publish only verifiable milestones and genuine client feedback. No awards, client
            totals, or reviews have been fabricated here—verified client feedback will appear once
            supplied and approved.
          </p>
        </div>
        <div className="p-7 border border-white/10 bg-[#121419] space-y-4">
          <h2 className="text-lg font-semibold text-white">Policies & Expectations</h2>
          <ul className="space-y-2 text-sm text-[#9996A2]">
            {LEGAL_DOCUMENTS.map((doc) => (
              <li key={doc.slug}>
                <Link to={`/legal/${doc.slug}`} className="hover:text-white underline">
                  {doc.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-4">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors"
        >
          <span>Start a Project Brief</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
