import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';

export function NotFoundPage() {
  useSeo({
    title: 'Page Not Found',
    description: 'The page you requested could not be found on MONTRILOGE.',
    noIndex: true,
  });

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-28 text-center">
      <p className="text-xs font-mono text-[#9996A2] mb-3">404</p>
      <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-4">Page not found</h1>
      <p className="text-sm sm:text-base text-[#9996A2] max-w-md mx-auto mb-8">
        The link you followed may have moved or does not exist.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="px-6 py-3 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors"
        >
          Return Home
        </Link>
        <Link
          to="/store"
          className="px-6 py-3 text-sm border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors"
        >
          Browse Store
        </Link>
      </div>
    </div>
  );
}
