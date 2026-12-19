import { useState } from 'react';
import { ExternalLink, Smartphone, Monitor, AlertCircle, Play } from 'lucide-react';
import type { PortfolioProject } from '../data/projects';

interface ProjectFrameProps {
  project: PortfolioProject;
  autoLoad?: boolean;
}

export function ProjectFrame({ project, autoLoad = false }: ProjectFrameProps) {
  const [loaded, setLoaded] = useState(autoLoad && project.embeddable);

  if (project.frameType === 'phone') {
    return (
      <div className="flex flex-col items-center justify-center py-8 px-4 bg-[#111318] border border-white/10">
        <div className="relative w-full max-w-[300px] aspect-[9/19] rounded-[36px] border-[6px] border-[#292B32] bg-[#090A0C] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] text-[#9996A2] font-mono">
            <span>9:41</span>
            <div className="w-16 h-4 rounded-full bg-[#17191E]" aria-hidden="true" />
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
          </div>

          <div className="flex flex-col items-center text-center gap-4 my-auto px-2">
            <div className="w-12 h-12 rounded-full border border-[#287BFF]/40 bg-[#17191E] flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-[#C0B9CC]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-mono text-[#9996A2] mb-1">Mobile Demo Slot</p>
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
            </div>
            <p className="text-xs text-[#9996A2] leading-relaxed">
              The supplied Netlify URL currently returns <span className="text-white font-mono">HTTP 404</span>.
              Real app screenshots, screen recordings, or a restored live link can be dropped into this frame.
            </p>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white border border-white/20 hover:border-[#287BFF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Check URL</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mx-auto w-24 h-1 rounded-full bg-[#292B32]" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full border border-white/10 bg-[#111318] overflow-hidden">
      {/* Frame chrome bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-white/10 bg-[#17191E]">
        <div className="flex items-center gap-2.5 min-w-0">
          <Monitor className="w-4 h-4 text-[#9996A2] shrink-0" aria-hidden="true" />
          <span className="text-xs font-mono text-[#C0B9CC] truncate">{project.liveUrl}</span>
        </div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-[#D0D1D0] hover:text-[#287BFF] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open Live Demo</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Viewport */}
      <div className="relative aspect-[16/10] w-full bg-[#090A0C]">
        {loaded ? (
          <iframe
            src={project.liveUrl}
            title={`${project.name} live demonstration preview`}
            className="w-full h-full border-0 bg-[#090A0C]"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-center px-6 py-10 bg-[#0E1015] relative">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${project.accentColor}1c 0%, rgba(9,10,12,0) 68%)`,
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-md flex flex-col items-center gap-4">
              <p className="text-xs font-mono text-[#9996A2] tabular-nums">
                Project {project.index} · {project.category}
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white">{project.name}</h3>
              <p className="text-sm text-[#9996A2] leading-relaxed">{project.tagline}</p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setLoaded(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>Load Live Preview</span>
                </button>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <p className="text-[11px] text-[#55565F]">
                Live demo loads on click so initial page speed stays fast.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
