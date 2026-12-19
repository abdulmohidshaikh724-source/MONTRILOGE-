import { Link, useParams } from 'react-router-dom';
import { getLegalBySlug, LEGAL_DOCUMENTS } from '../data/legal';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function LegalPage() {
  const { slug = 'privacy' } = useParams();
  const doc = getLegalBySlug(slug);

  useSeo({
    title: doc ? doc.title : 'Policy Not Found',
    description: doc ? doc.summary : 'Legal policy not found.',
    noIndex: !doc,
  });

  if (!doc) return <NotFoundPage />;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <aside className="lg:col-span-3 space-y-2">
        <p className="text-xs text-[#9996A2] mb-4">Legal & Policies</p>
        {LEGAL_DOCUMENTS.map((item) => (
          <Link
            key={item.slug}
            to={`/legal/${item.slug}`}
            className={`block px-3.5 py-2 text-sm border-b border-white/5 transition-colors ${
              item.slug === doc.slug
                ? 'text-white font-medium bg-[#121419]'
                : 'text-[#9996A2] hover:text-white'
            }`}
          >
            {item.shortTitle}
          </Link>
        ))}
      </aside>

      <article className="lg:col-span-9 max-w-3xl space-y-8">
        <div>
          <p className="text-xs text-[#9996A2] mb-3">{doc.effectiveNote}</p>
          <h1 className="text-4xl font-semibold text-white mb-4">{doc.title}</h1>
          <p className="text-base text-[#D0D1D0] leading-relaxed">{doc.summary}</p>
        </div>

        <div className="space-y-8 pt-6 border-t border-white/10">
          {doc.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold text-white">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-sm text-[#9996A2] leading-relaxed">{p}</p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#9996A2] leading-relaxed">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
