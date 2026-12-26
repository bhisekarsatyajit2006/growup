/*
 * From Uiverse.io by eslam-hany - https://uiverse.io/eslam-hany/selfish-bobcat-73
 * MIT License, Copyright (c) eslam-hany (Eslam Hany)
 */

import React, { useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { ServiceItem } from '@/src/content/agencyData';
import { ROUTES } from '@/src/lib/routes';

const SERVICE_CARD_BG: Record<string, string> = {
  'digital-marketing':
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
  'social-media-management':
    'https://images.unsplash.com/photo-1535451801241-b5395e1d4a1b?auto=format&fit=crop&w=900&q=80',
  'reels-video-production':
    'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80',
  'branding-graphic-design':
    'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80',
  'performance-marketing':
    'https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=900&q=80',
  'website-development':
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
};

interface ServiceBookCardProps {
  service: ServiceItem;
  onNavigate: (e: React.MouseEvent, path: string) => void;
}

export const ServiceBookCard: React.FC<ServiceBookCardProps> = ({ service, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const bgImg = SERVICE_CARD_BG[service.slug] || SERVICE_CARD_BG['digital-marketing'];

  const toggleTouchOpen = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <article
      className="gu-service-book border border-slate-200/80 select-none"
      data-open={isOpen ? 'true' : 'false'}
      onMouseLeave={() => setIsOpen(false)}
      onClick={toggleTouchOpen}
    >
      {/* Inside page revealed when cover rotates open */}
      <div className="gu-service-inside overflow-hidden w-full p-6 sm:p-7 pl-14 sm:pl-16 flex flex-col justify-between bg-[#07152D] text-white rounded-[14px]">
        {/* Static online background photo behind text with light scrim so image shows clearly */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <img
            src={bgImg}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center brightness-110 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050E1F]/80 via-[#050E1F]/45 to-[#050E1F]/60" />
        </div>

        <div className="relative z-10 [text-shadow:0_1px_10px_rgba(5,14,31,0.95)]">
          <div className="flex items-center justify-between text-xs font-mono text-slate-200 mb-3">
            <span className="text-[#8AC0FF] font-semibold tabular-nums">{service.index}.</span>
            <span>{service.outcomes[0]?.value}</span>
          </div>
          <h3 className="font-display text-xl font-bold text-white">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm text-slate-100 leading-relaxed">{service.summary}</p>
          <ul className="mt-4 space-y-1.5 text-xs font-medium text-slate-100">
            {service.deliverables.slice(0, 3).map((d) => (
              <li key={d} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5EA2FF] shrink-0" aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-white/25 flex items-center justify-between gap-3 [text-shadow:0_1px_8px_rgba(5,14,31,0.95)]">
          <a
            href={ROUTES.serviceDetail(service.slug)}
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(e, ROUTES.serviceDetail(service.slug));
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8AC0FF] hover:text-white transition-colors"
          >
            <span>View Service Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          {isOpen && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                e.currentTarget.blur();
                setIsOpen(false);
              }}
              className="text-[11px] font-mono text-slate-300 hover:text-white md:hidden"
            >
              Close
            </button>
          )}
        </div>
      </div>

      {/* Hinged 3D book cover */}
      <div
        className="gu-service-cover border border-slate-300/80 overflow-hidden"
        aria-hidden="true"
      >
        {/* Left book spine binding */}
        <div className="absolute inset-y-0 left-0 w-3.5 bg-[#050E1F]" />
        <div className="absolute inset-y-0 left-3.5 w-px bg-[#146EF5]/40" />

        <div className="w-full h-full px-7 pl-9 py-7 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[#146EF5] tabular-nums">
              {service.index}.
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              {service.outcomes[0]?.value}
            </span>
          </div>

          <div className="my-auto py-4">
            <p className="gu-service-cover__title font-display text-[#050E1F] tracking-tight leading-snug">
              {service.title}
            </p>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-2">
              {service.tagline}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-300/70">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#050E1F]">
              <BookOpen className="w-3.5 h-3.5 text-[#146EF5]" />
              <span className="hidden md:inline">Hover to open</span>
              <span className="md:hidden">Tap to open</span>
            </span>
            <span className="font-mono text-[11px] text-[#146EF5] font-semibold">
              Grow-Up
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
