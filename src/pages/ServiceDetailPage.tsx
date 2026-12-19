import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { getServiceBySlug } from '../data/services';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { buildMailtoUrl, buildWhatsAppUrl } from '../data/brand';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = getServiceBySlug(slug);

  useSeo({
    title: service ? service.title : 'Service Not Found',
    description: service
      ? service.summary
      : 'The requested service page could not be found on MONTRILOGE.',
    noIndex: !service,
  });

  if (!service) return <NotFoundPage />;

  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  const inquiryMsg = `Hello MONTRILOGE, I would like to request a quote for ${service.title} (${service.availability}).`;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-14 lg:py-20">
      <Link
        to="/services"
        className="inline-flex items-center gap-2 text-xs text-[#9996A2] hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>All Services</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
        <div className="lg:col-span-8 space-y-6">
          <p className="text-xs font-mono text-[#9996A2] tabular-nums">
            Service {service.index} · {service.availability}
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-white">{service.title}</h1>
          <p className="text-base sm:text-lg text-[#D0D1D0] leading-relaxed max-w-[65ch]">
            {service.overview}
          </p>
        </div>

        <div className="lg:col-span-4 border border-white/10 bg-[#121419] p-6 flex flex-col gap-4 h-fit">
          <p className="text-xs text-[#9996A2]">Individual Quotation</p>
          <p className="text-sm text-[#D0D1D0] leading-relaxed">
            Every project is quoted based on requirements, complexity, and desired timeline.
          </p>
          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={buildWhatsAppUrl(inquiryMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Inquire via WhatsApp</span>
          </a>
          <a
            href={buildMailtoUrl(`Project Inquiry: ${service.title}`, inquiryMsg)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm border border-white/10 text-[#9996A2] hover:text-white hover:border-white/30 transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Send Email</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-16 border-b border-white/10">
        <div>
          <h2 className="text-xl font-semibold text-white mb-5">Problems It Solves</h2>
          <ul className="space-y-3 text-sm text-[#9996A2] leading-relaxed">
            {service.problemsSolved.map((item) => (
              <li key={item} className="pb-3 border-b border-white/5">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-5">Key Deliverables</h2>
          <ul className="space-y-3 text-sm text-[#D0D1D0] leading-relaxed">
            {service.deliverables.map((item) => (
              <li key={item} className="pb-3 border-b border-white/5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-b border-white/10">
        <div className="lg:col-span-4">
          <h2 className="text-xl font-semibold text-white mb-4">Suitable Clients</h2>
          <ul className="space-y-2 text-sm text-[#9996A2]">
            {service.suitableClients.map((client) => (
              <li key={client}>{client}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-8">
          <h2 className="text-xl font-semibold text-white mb-4">Development Approach</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {service.approach.map((stage, i) => (
              <div key={stage.step} className="p-5 border border-white/10 bg-[#121419]">
                <p className="text-xs font-mono text-[#9996A2] mb-2 tabular-nums">0{i + 1}</p>
                <h3 className="text-base font-semibold text-white mb-2">{stage.step}</h3>
                <p className="text-xs text-[#9996A2] leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {relatedProjects.length > 0 && (
        <div className="py-16 border-b border-white/10">
          <h2 className="text-xl font-semibold text-white mb-6">Relevant Portfolio Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.slug}`}
                className="p-6 border border-white/10 bg-[#121419] hover:border-[#287BFF]/60 transition-colors"
              >
                <p className="text-xs text-[#9996A2] mb-2">
                  {proj.category} · {proj.status}
                </p>
                <h3 className="text-lg font-semibold text-white mb-2">{proj.name}</h3>
                <p className="text-sm text-[#9996A2]">{proj.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {service.faqs.length > 0 && (
        <div className="pt-16 max-w-3xl">
          <h2 className="text-xl font-semibold text-white mb-6">Service FAQs</h2>
          <div className="space-y-6">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="pb-6 border-b border-white/10">
                <h3 className="text-base font-medium text-white mb-2">{faq.question}</h3>
                <p className="text-sm text-[#9996A2] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
