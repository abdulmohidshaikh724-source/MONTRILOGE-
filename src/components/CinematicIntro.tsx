import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

const SESSION_KEY = 'montriloge_intro_seen';

export function CinematicIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    if (window.sessionStorage.getItem(SESSION_KEY) === '1') return;

    setVisible(true);
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(SESSION_KEY, '1');
      setVisible(false);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    }
    setVisible(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#090A0C] flex flex-col items-center justify-center gap-6 px-6"
      role="dialog"
      aria-label="MONTRILOGE introduction"
    >
      <div className="animate-intro-reveal flex flex-col items-center gap-4 text-center">
        <BrandMark size="lg" />
        <p className="text-sm text-[#9996A2] tracking-wide">
          Beyond Digital. Beyond Ordinary.
        </p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        className="mt-4 px-4 py-2 text-xs text-[#9996A2] border border-white/15 hover:text-white hover:border-white/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        Skip Intro
      </button>
    </div>
  );
}
