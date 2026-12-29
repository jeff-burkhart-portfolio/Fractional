import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Footer from './Footer';
import Container from './Container';
import { siteConfig } from '../siteConfig';

const NAV = [
  { to: '/about', label: 'About' },
  { to: '/how-i-lead', label: 'How I Lead' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/recommendations', label: 'Recommendations' },
  { to: '/resume', label: 'Resume' },
  { to: '/#contact', label: 'Contact', hash: true },
];

function TalkButton({ className }) {
  return siteConfig.calendarUrl ? (
    <a href={siteConfig.calendarUrl} target="_blank" rel="noreferrer" className={className}>
      Let’s talk
    </a>
  ) : (
    <Link to="/#contact" className={className}>
      Let’s talk
    </Link>
  );
}

export default function Layout({ children }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between gap-6">
            <Link to="/" className="shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight">
              {siteConfig.brandName}
            </Link>
            <nav aria-label="Main" className="hidden items-center gap-6 whitespace-nowrap text-sm lg:flex">
              {NAV.map(({ to, label, hash }) =>
                hash ? (
                  <Link key={to} to={to} className="text-gray-600 hover:text-gray-900">
                    {label}
                  </Link>
                ) : (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `hover:text-gray-900 ${isActive ? 'font-medium text-gray-900' : 'text-gray-600'}`
                    }
                  >
                    {label}
                  </NavLink>
                )
              )}
              <TalkButton className="rounded-xl bg-ink px-4 py-2 font-medium text-white hover:bg-ink-light" />
            </nav>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 shadow-sm hover:bg-gray-50 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? 'Close' : 'Menu'}
            </button>
          </div>

          {mobileOpen && (
            <nav id="mobile-nav" aria-label="Main" className="grid gap-1 pb-4 lg:hidden">
              {NAV.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-3 text-base ${
                    location.pathname === to ? 'bg-gray-100 font-medium text-gray-900' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <TalkButton className="mt-2 rounded-xl bg-ink px-3 py-3 text-center text-base font-medium text-white hover:bg-ink-light" />
            </nav>
          )}
        </Container>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
}
