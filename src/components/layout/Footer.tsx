import React from 'react';
import { GrowUpBrandMark } from './Navbar';
import {
  AGENCY_EMAIL,
  AGENCY_LOCATION,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SERVICES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/src/content/agencyData';
import { SocialIcons } from '@/src/components/ui/SocialMediaOrbit';
import { ROUTES } from '@/src/lib/routes';
import orbyteLogo from '@/src/assets/images/orbyte-logo.jpg';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      {/* Website Developer Credit Strip Above Footer */}
      <div className="bg-white border-t border-slate-200/80 py-5 px-4">
        <div className="mx-auto max-w-[1240px] flex justify-center">
          <a
            href="https://www.instagram.com/orbyte_technologies?evlk=eGZzNjd4ajMyN3Vo"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-slate-200 bg-[#050E1F] text-white hover:border-[#146EF5] px-4 py-2 text-xs sm:text-sm shadow-[0_10px_28px_rgba(5,14,31,0.12)] transition-all duration-200"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-0.5 overflow-hidden shadow-xs">
              <img
                src={orbyteLogo}
                alt="Orbyte Technologies Logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-slate-200 group-hover:text-white transition-colors">
              Website Developed by <strong className="font-semibold text-white">Orbyte Technologies</strong>
            </span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white shadow-xs">
              <SocialIcons.instagram />
            </span>
          </a>
        </div>
      </div>

      <footer className="bg-[#050E1F] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <a href="/" onClick={(e) => nav(e, '/')} className="inline-block">
              <GrowUpBrandMark />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Grow-Up Digital Marketing Agency builds high-converting websites, reels, brand systems, and performance ad engines for ambitious businesses.
            </p>
            <div className="group mt-3 block max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg transition-all duration-300 hover:border-[#3B89FF]/60 hover:shadow-[#146EF5]/10">
              <div className="relative h-40 overflow-hidden">
                <iframe
                  title="Grow-Up Digital location map"
                  src="https://www.google.com/maps?q=20.9293035,77.7534502&z=15&output=embed"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[20%] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  tabIndex={-1}
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-white">Mahavir Market, Amravati</p>
                  <a
                    href="https://maps.app.goo.gl/g5FCwZnZaHngJJcdA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-[11px] text-slate-400 hover:text-[#3B89FF] transition-colors"
                  >
                    Open in Google Maps
                  </a>
                </div>
                <a
                  href="https://maps.app.goo.gl/g5FCwZnZaHngJJcdA"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Grow-Up Digital location in Google Maps"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#146EF5] text-sm text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </a>
              </div>
            </div>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <p>{AGENCY_LOCATION}</p>
              <p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#3B89FF] transition-colors tabular-nums"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </p>
              <p>
                <a href={`mailto:${AGENCY_EMAIL}`} className="hover:text-[#3B89FF] transition-colors">
                  {AGENCY_EMAIL}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-[#3B89FF] transition-colors"
                >
                  <span className="p-1 rounded-md bg-white inline-flex">
                    <SocialIcons.instagram />
                  </span>
                  <span>Instagram: {INSTAGRAM_HANDLE}</span>
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                { label: 'Home', path: ROUTES.home },
                { label: 'About Us', path: ROUTES.about },
                { label: 'Industries We Serve', path: ROUTES.industries },
                { label: 'Our Work', path: ROUTES.work },
                { label: 'Blogs & Insights', path: ROUTES.blog },
                { label: 'Free Business Audit', path: ROUTES.audit },
                { label: 'Contact Us', path: ROUTES.contact },
              ].map((item) => (
                <li key={item.path}>
                  <a href={item.path} onClick={(e) => nav(e, item.path)} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={ROUTES.serviceDetail(service.slug)}
                    onClick={(e) => nav(e, ROUTES.serviceDetail(service.slug))}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Start Growing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ready to audit your digital channels and unlock predictable lead flow?
            </p>
            <a
              href={ROUTES.audit}
              onClick={(e) => nav(e, ROUTES.audit)}
              className="inline-flex items-center justify-center rounded-lg bg-[#146EF5] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2575FC] transition-colors whitespace-nowrap"
            >
              Book Free Audit
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Grow-Up Digital Marketing Agency. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Amravati, Maharashtra</span>
            <span aria-hidden="true">·</span>
            <a href={ROUTES.contact} onClick={(e) => nav(e, ROUTES.contact)} className="hover:text-white transition-colors">
              Privacy & Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};
