import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { ProjectFrame } from '../components/ProjectFrame';
import { useSeo } from '../hooks/useSeo';

export function ProjectsPage() {
  useSeo({
    title: 'Portfolio & Demo Projects',
    description:
      'Inspect MONTRILOGE demonstration projects including AUREL FORM 01 (3D), NOIRÉ PARFUMS (E-commerce), Sift (Web App), and BITEMATE (Mobile slot).',
  });

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24">
      <div className="max-w-3xl mb-14">
        <p className="text-xs text-[#9996A2] mb-3">Portfolio / Demonstrations</p>
        <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-5">
          Selected Projects
        </h1>
        <p className="text-base text-[#9996A2] leading-relaxed">
          All projects below are transparently labeled with their true demonstration and deployment
          status. We do not invent client outcomes, production metrics, or fake live previews.
        </p>
      </div>

      <div className="space-y-16">
        {PORTFOLIO_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-white/10 items-start"
          >
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-mono text-[#9996A2] tabular-nums">
                Project {project.index} · {project.category}
              </p>
              <h2 className="text-3xl font-semibold text-white">{project.name}</h2>
              <p className="text-sm text-[#D0D1D0]">{project.status}</p>
              <p className="text-sm text-[#9996A2] leading-relaxed">{project.overview}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Full Case Study</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{project.embeddable ? 'Open Live Demo' : 'Check URL'}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ProjectFrame project={project} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
