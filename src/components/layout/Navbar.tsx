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
  { label: 'Reviews', path: '/#reviews' },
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
  const [currentHash, setCurrentHash] = useState<string>(
    () => (typeof window !== 'undefined' ? window.location.hash : '')
  );

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash || '');
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const hashPart = path.includes('#') ? `#${path.split('#')[1]}` : '';
    setCurrentHash(hashPart);
    onNavigate(path);
  };

  const isActive = (path: string) => {
    if (path.includes('#')) {
      return currentPath === '/' && currentHash === `#${path.split('#')[1]}`;
    }
    if (path === '/') {
      return currentPath === '/' && currentHash !== '#reviews';
    }
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          scrolled
            ? 'bg-[#050E1F]/[0.96] lg:bg-[#050E1F]/80 lg:backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(5,14,31,0.35)]'
            : 'bg-[#050E1F]/[0.92] lg:bg-[#050E1F]/55 lg:backdrop-blur-md border-b border-white/5'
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
            <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary Navigation">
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
                className="lg:hidden relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 active:scale-95 transition-[background-color,transform] duration-200"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                <Menu
                  className={cn(
                    'w-5 h-5 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    mobileOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                  )}
                />
                <X
                  className={cn(
                    'w-5 h-5 absolute transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    mobileOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
                  )}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer (CSS Grid 0fr <-> 1fr + GPU transform for silky open/close) */}
        <div
          aria-hidden={!mobileOpen}
          className={cn(
            'lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#050E1F]/[0.98] border-b border-white/10 shadow-[0_18px_40px_rgba(2,8,22,0.5)] will-change-[grid-template-rows,opacity]',
            mobileOpen
              ? 'grid-rows-[1fr] opacity-100 pointer-events-auto'
              : 'grid-rows-[0fr] opacity-0 pointer-events-none border-b-transparent'
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <nav
              className={cn(
                'px-4 py-4 space-y-1 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
              )}
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.path);
                return (
                  <a
                    key={link.path}
                    href={link.path}
                    tabIndex={mobileOpen ? 0 : -1}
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
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={(e) => handleLink(e, '/audit')}
                  className="flex items-center justify-center gap-2 min-h-[46px] w-full rounded-xl bg-[#146EF5] px-4 py-3 text-sm font-semibold text-white hover:bg-[#2575FC] active:scale-[0.98] transition-[background-color,transform]"
                >
                  <span>Get Free Business Audit</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Outside-Tap Scrim for smooth drawer dismissal */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={cn(
          'lg:hidden fixed inset-x-0 bottom-0 top-16 z-40 bg-[#020817]/55 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      />
    </>
  );
};
