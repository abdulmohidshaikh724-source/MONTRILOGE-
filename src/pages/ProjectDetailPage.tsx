import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { ProjectFrame } from '../components/ProjectFrame';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);

  useSeo({
    title: project ? project.name : 'Project Not Found',
    description: project ? project.tagline : 'Portfolio project not found.',
    noIndex: !project,
  });

  if (!project) return <NotFoundPage />;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-14 lg:py-20">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-xs text-[#9996A2] hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>All Projects</span>
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-mono text-[#9996A2] mb-3 tabular-nums">
            Project {project.index} · {project.category} · {project.status}
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-white">{project.name}</h1>
        </div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors whitespace-nowrap shrink-0 w-fit"
        >
          <span>{project.embeddable ? 'Open Live Demo' : 'Check Supplied URL'}</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div className="mb-14">
        <ProjectFrame project={project} autoLoad={project.embeddable} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-14 border-b border-white/10">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Overview</h2>
          <p className="text-sm text-[#9996A2] leading-relaxed">{project.overview}</p>
          <h3 className="text-base font-semibold text-white pt-4">Objectives</h3>
          <ul className="space-y-2 text-sm text-[#9996A2]">
            {project.objectives.map((o) => (
              <li key={o} className="pb-2 border-b border-white/5">{o}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Features & Verified Details</h2>
          <ul className="space-y-2 text-sm text-[#D0D1D0]">
            {project.features.map((f) => (
              <li key={f} className="pb-2 border-b border-white/5">{f}</li>
            ))}
          </ul>
          <h3 className="text-base font-semibold text-white pt-4">Known Technologies</h3>
          <ul className="space-y-2 text-sm text-[#9996A2]">
            {project.technologiesKnown.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-14">
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">What Is Interactive</h2>
          <ul className="space-y-2 text-sm text-[#9996A2]">
            {project.whatIsInteractive.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="p-6 border border-white/10 bg-[#121419]">
          <h2 className="text-lg font-semibold text-white mb-4">Limitations & Demo Notes</h2>
          <ul className="space-y-2 text-sm text-[#9996A2]">
            {project.limitationsAndNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
