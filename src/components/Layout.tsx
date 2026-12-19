import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { CookieBanner } from './CookieBanner';
import { BRAND, SOCIAL_LINKS } from '../data/brand';
import { LEGAL_DOCUMENTS } from '../data/legal';
import { useAuth } from '../contexts/AuthContext';

const PRIMARY_NAV = [
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/store', label: 'Store' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showCookiePrefs, setShowCookiePrefs] = useState(false);
  const { pathname } = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#090A0C] text-[#D0D1D0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#287BFF] focus:text-white focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Strict 3-zone single-row header */}
      <header className="sticky top-0 z-30 h-16 border-b border-white/10 bg-[#090A0C]/92 backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto h-full px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link to="/" className="whitespace-nowrap shrink-0" aria-label="MONTRILOGE Home">
            <BrandMark size="sm" />
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b ${
                    isActive
                      ? 'text-white border-[#287BFF]'
                      : 'text-[#9996A2] border-transparent hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/account"
              className="hidden md:inline-flex items-center px-4 py-2 text-xs font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors whitespace-nowrap shrink-0"
            >
              {user ? 'Account' : 'Sign In'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#D0D1D0] border border-white/15 hover:border-white/35 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden border-b border-white/10 bg-[#0D0F13] px-6 py-5"
          >
            <div className="flex flex-col gap-1">
              {[...PRIMARY_NAV, { to: '/client-experience', label: 'Client Experience' }, { to: '/faqs', label: 'FAQs' }].map(
                (item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="py-2.5 text-base text-[#D0D1D0] hover:text-white border-b border-white/5"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <Link
                to="/account"
                className="mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors"
              >
                {user ? 'Open Customer Account' : 'Sign In with Google'}
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 animate-route-enter" key={pathname}>
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-[#0B0C10]">
        <div className="max-w-[1280px] mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
            <div className="md:col-span-4 space-y-4">
              <Link to="/" aria-label="MONTRILOGE Home" className="inline-block">
                <BrandMark size="md" />
              </Link>
              <p className="text-sm text-[#9996A2] leading-relaxed max-w-sm">
                {BRAND.tagline} {BRAND.secondaryStatement}
              </p>
              <div className="flex flex-col gap-2 pt-2 text-sm">
                <a
                  href={BRAND.emailHref}
                  className="inline-flex items-center gap-2 text-[#D0D1D0] hover:text-[#287BFF] transition-colors w-fit"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D0D1D0] hover:text-[#287BFF] transition-colors w-fit"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.whatsappNumber}</span>
                </a>
                <p className="text-xs text-[#55565F] pt-1">Based in {BRAND.country} · Serving clients worldwide</p>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="text-sm font-semibold text-white">Studio</h2>
              <ul className="space-y-2 text-sm text-[#9996A2]">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/projects" className="hover:text-white transition-colors">Portfolio</Link></li>
                <li><Link to="/store" className="hover:text-white transition-colors">Digital Store</Link></li>
                <li><Link to="/client-experience" className="hover:text-white transition-colors">Client Experience</Link></li>
                <li><Link to="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="text-sm font-semibold text-white">Legal & Policies</h2>
              <ul className="space-y-2 text-sm text-[#9996A2]">
                {LEGAL_DOCUMENTS.map((doc) => (
                  <li key={doc.slug}>
                    <Link to={`/legal/${doc.slug}`} className="hover:text-white transition-colors">
                      {doc.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setShowCookiePrefs(true)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Cookie Preferences
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="text-sm font-semibold text-white">Official Channels</h2>
              <ul className="grid grid-cols-2 gap-2 text-sm text-[#9996A2]">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <span>{social.name}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#55565F]">
            <p>© {new Date().getFullYear()} MONTRILOGE. All rights reserved.</p>
            <p>Direct communication via WhatsApp & Email · No automated checkout charges</p>
          </div>
        </div>
      </footer>

      <CookieBanner forceOpen={showCookiePrefs} onCloseForce={() => setShowCookiePrefs(false)} />
    </div>
  );
}
