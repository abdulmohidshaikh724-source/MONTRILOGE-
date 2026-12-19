import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CONSENT_KEY = 'montriloge_cookie_consent';

interface CookieBannerProps {
  forceOpen?: boolean;
  onCloseForce?: () => void;
}

export function CookieBanner({ forceOpen = false, onCloseForce }: CookieBannerProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setOpen(true);
      return;
    }
    if (typeof window === 'undefined') return;
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (!saved) {
      // Delay gently so we never fire a jarring popup on first render
      const timer = window.setTimeout(() => setOpen(true), 2200);
      return () => window.clearTimeout(timer);
    }
  }, [forceOpen]);

  if (!open) return null;

  const choose = (value: 'accepted' | 'essential') => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(CONSENT_KEY, value);
    }
    setOpen(false);
    onCloseForce?.();
  };

  return (
    <aside
      aria-label="Cookie and storage preferences"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 border border-white/15 bg-[#121419] p-4"
    >
      <p className="text-xs text-[#D0D1D0] leading-relaxed mb-3">
        We use essential storage for sign-in sessions and currency preferences. Optional analytics
        remain off unless configured and accepted.{' '}
        <Link to="/legal/cookies" className="text-[#287BFF] hover:underline">
          Cookie Policy
        </Link>
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => choose('essential')}
          className="px-3.5 py-2 text-xs font-medium border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="px-3.5 py-2 text-xs font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Accept Optional
        </button>
      </div>
    </aside>
  );
}
