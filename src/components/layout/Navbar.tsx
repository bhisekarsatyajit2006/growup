import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { ROUTES } from '@/src/lib/routes';
import logoNavImg from '@/src/assets/images/logo-nav.png';

export interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', path: ROUTES.home },
  { label: 'About', path: ROUTES.about },
  { label: 'Services', path: ROUTES.services },
  { label: 'Industries', path: ROUTES.industries },
  { label: 'Work', path: ROUTES.work },
  { label: 'Blogs', path: ROUTES.blog },
  { label: 'Contact', path: ROUTES.contact },
];

export const GrowUpBrandMark: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <span
    className={cn(
      'inline-flex items-center whitespace-nowrap shrink-0 rounded-xl transition-colors',
      dark ? '' : 'bg-white px-2.5 py-1.5 shadow-sm'
    )}
    style={dark ? undefined : { backgroundColor: '#ffffff' }}
  >
    <img
      src={logoNavImg}
      alt="GROW-UP Digital"
      className="h-7 sm:h-8 w-auto object-contain select-none"
      draggable={false}
    />
  </span>
);

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#050E1F]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(5,14,31,0.35)]'
          : 'bg-[#050E1F]/55 backdrop-blur-md border-b border-white/5'
      )}
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="focus-visible:outline-2 focus-visible:outline-[#146EF5] focus-visible:outline-offset-4 rounded-md shrink-0"
            aria-label="Grow-Up Digital Marketing Agency Home"
          >
            <GrowUpBrandMark />
          </a>

          {/* Zone 2: Single-line Nav Links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.path);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLink(e, link.path)}
                  className={cn(
                    'relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#146EF5] rounded',
                    active ? 'text-white' : 'text-slate-300 hover:text-white'
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#146EF5] transition-transform duration-300 origin-left',
                      active ? 'scale-x-100' : 'scale-x-0'
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/audit"
              onClick={(e) => handleLink(e, '/audit')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#146EF5] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#2575FC] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Free Audit</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300 bg-[#050E1F]/95 backdrop-blur-2xl border-b border-white/10',
          mobileOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        )}
      >
        <nav className="px-4 py-4 space-y-1" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.path);
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLink(e, link.path)}
                className={cn(
                  'flex items-center justify-between min-h-[44px] px-4 rounded-xl text-sm font-medium transition-colors',
                  active ? 'bg-[#146EF5]/20 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                )}
              >
                <span>{link.label}</span>
                {active && <span className="text-xs font-mono text-[#3B89FF]">Active</span>}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href="/audit"
              onClick={(e) => handleLink(e, '/audit')}
              className="flex items-center justify-center gap-2 min-h-[46px] w-full rounded-xl bg-[#146EF5] px-4 py-3 text-sm font-semibold text-white hover:bg-[#2575FC] transition-colors"
            >
              <span>Get Free Business Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};
