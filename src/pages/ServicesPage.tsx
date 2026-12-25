import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/src/content/agencyData';
import { SocialIcons, SocialMediaOrbit } from '@/src/components/ui/SocialMediaOrbit';
import { ROUTES } from '@/src/lib/routes';

import imgDigitalMarketing from '@/src/assets/images/hero_agency_studio_1797433601180.jpg';
import imgSocialMedia from '@/src/assets/images/about_creative_team_1797433603684.jpg';
import imgReelsVideo from '@/src/assets/images/work_reels_production_1797433601803.jpg';
import imgBranding from '@/src/assets/images/work_ecommerce_brand_1797433600842.jpg';
import imgPerformance from '@/src/assets/images/work_real_estate_campaign_1797433601547.jpg';
import imgWebsite from '@/src/assets/images/work_web_platform_1797433602431.jpg';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

const SERVICE_BG_IMAGES: Record<string, string> = {
  'digital-marketing': imgDigitalMarketing,
  'social-media-management': imgSocialMedia,
  'reels-video-production': imgReelsVideo,
  'branding-graphic-design': imgBranding,
  'performance-marketing': imgPerformance,
  'website-development': imgWebsite,
};

const ServiceLineLogo: React.FC<{ slug: string }> = ({ slug }) => {
  switch (slug) {
    case 'digital-marketing':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <path
            d="M8 34L18 24L25 30L39 14"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31 14H39V22"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 40H37"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="24" r="2.2" fill="currentColor" />
          <circle cx="25" cy="30" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'social-media-management':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <circle cx="14" cy="24" r="4.5" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="34" cy="13" r="4.5" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="34" cy="35" r="4.5" stroke="currentColor" strokeWidth="2.1" />
          <path
            d="M18 21.8L30 15.2M18 26.2L30 32.8"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M33.5 7V5M40 13H42M33.5 43V41"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'reels-video-production':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect x="7" y="12" width="34" height="24" rx="5" stroke="currentColor" strokeWidth="2.1" />
          <path d="M7 19H41" stroke="currentColor" strokeWidth="2" />
          <path
            d="M14 12L18 19M24 12L28 19M34 12L38 19"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M21 24.2L29.5 28.5L21 32.8V24.2Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'branding-graphic-design':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <path
            d="M24 8L35 23L29 35H19L13 23L24 8Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M24 8V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="24" r="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M16 40H32" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'website-development':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect x="6" y="10" width="36" height="28" rx="4.5" stroke="currentColor" strokeWidth="2.1" />
          <path d="M6 17.5H42" stroke="currentColor" strokeWidth="2" />
          <circle cx="11.5" cy="13.8" r="1.2" fill="currentColor" />
          <circle cx="15.5" cy="13.8" r="1.2" fill="currentColor" />
          <path
            d="M19 24.5L14.5 28L19 31.5M29 24.5L33.5 28L29 31.5M25.5 23L22.5 33"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'performance-marketing':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="24" cy="24" r="8.5" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M24 5V10M24 38V43M5 24H10M38 24H43"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2.5" fill="currentColor" />
        </svg>
      );
  }
};

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const socialService = SERVICES.find((s) => s.highlightSocial);

  return (
    <div className="pt-20">
      <section className="bg-[#050E1F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">Our Services</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Everything required to capture attention and convert demand.
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl">
            Hover or tap any service card below to preview it and explore deliverables, process steps, and expected outcomes.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F4F7FC]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Interactive Hover-Reveal Service Cards (matching video layout) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => {
              const bgImg = SERVICE_BG_IMAGES[service.slug] || imgDigitalMarketing;
              const isTouchActive = activeSlug === service.slug;

              return (
                <div key={service.slug} className="relative pt-7 flex flex-col items-center">
                  {/* Top connector track stem */}
                  <div className="pointer-events-none absolute top-0 inset-x-0 hidden md:flex flex-col items-center" aria-hidden="true">
                    <div className="h-1.5 w-full bg-[#146EF5]/15 rounded-full" />
                    <span className="-mt-2.5 h-3.5 w-3.5 rounded-sm bg-[#146EF5] ring-4 ring-[#F4F7FC]" />
                    <span className="h-4 border-l-2 border-dashed border-[#146EF5]/45" />
                  </div>

                  <article
                    onClick={(e) => {
                      // On touch devices, first tap reveals the hover image; second tap opens details
                      if (window.matchMedia('(pointer: coarse)').matches && !isTouchActive) {
                        e.preventDefault();
                        setActiveSlug(service.slug);
                        return;
                      }
                      onNavigate(ROUTES.serviceDetail(service.slug));
                    }}
                    className={`group relative w-full h-full min-h-[370px] overflow-hidden rounded-3xl bg-white border border-slate-200/90 shadow-[0_14px_40px_rgba(5,14,31,0.06)] hover:shadow-[0_24px_56px_rgba(5,14,31,0.22)] hover:-translate-y-1 transition-all duration-500 cursor-pointer flex flex-col justify-between items-center text-center pt-9 px-7 pb-0 ${
                      isTouchActive ? 'shadow-[0_24px_56px_rgba(5,14,31,0.22)] -translate-y-1' : ''
                    }`}
                  >
                    {/* Hover Background Image Behind Text */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ease-out ${
                        isTouchActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <img
                        src={bgImg}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                          isTouchActive ? 'scale-105' : 'scale-100 group-hover:scale-105'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-[#050E1F]/80 via-[#050E1F]/78 to-[#050E1F]/92" />
                    </div>

                    {/* Top Line-Art SVG Logo Box + Title + Description */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 shadow-xs ${
                          isTouchActive
                            ? 'bg-[#146EF5] text-white scale-105'
                            : 'bg-[#EBF3FF] text-[#050E1F] group-hover:bg-[#146EF5] group-hover:text-white group-hover:scale-105'
                        }`}
                      >
                        <ServiceLineLogo slug={service.slug} />
                      </div>

                      <h2
                        className={`mt-6 font-display text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${
                          isTouchActive ? 'text-white' : 'text-[#050E1F] group-hover:text-white'
                        }`}
                      >
                        {service.title}
                      </h2>

                      <p
                        className={`mt-3 text-sm leading-relaxed transition-colors duration-300 line-clamp-3 ${
                          isTouchActive ? 'text-slate-200' : 'text-slate-600 group-hover:text-slate-200'
                        }`}
                      >
                        {service.summary}
                      </p>

                      {service.outcomes[0] && (
                        <span
                          className={`mt-4 inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors duration-300 ${
                            isTouchActive
                              ? 'bg-white/15 text-[#7AB8FF]'
                              : 'bg-[#F4F7FC] text-[#146EF5] group-hover:bg-white/15 group-hover:text-[#7AB8FF]'
                          }`}
                        >
                          {service.outcomes[0].value}
                        </span>
                      )}
                    </div>

                    {/* Bottom Flush Dome Pill ("Step 01" / Service Index Style) */}
                    <a
                      href={ROUTES.serviceDetail(service.slug)}
                      onClick={(e) => {
                        e.stopPropagation();
                        nav(e, ROUTES.serviceDetail(service.slug));
                      }}
                      className="relative z-10 mt-7 inline-flex items-center gap-2 rounded-t-full bg-[#146EF5] hover:bg-[#2575FC] px-8 py-2.5 text-sm font-semibold text-white shadow-[0_-4px_18px_rgba(20,110,245,0.28)] transition-colors"
                    >
                      <span>Service {service.index}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </article>
                </div>
              );
            })}
          </div>

          {/* Multi-Platform Social Media Orbit Spotlight */}
          {socialService && (
            <div className="mt-14 rounded-3xl bg-[#050E1F] text-white border border-white/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
              <div className="lg:col-span-6 space-y-4">
                <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">
                  Omnichannel Social Engine
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">{socialService.title}</h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{socialService.description}</p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="p-2 rounded-lg bg-white"><SocialIcons.instagram /></span>
                  <span className="p-2 rounded-lg bg-white"><SocialIcons.facebook /></span>
                  <span className="p-2 rounded-lg bg-white"><SocialIcons.linkedin /></span>
                  <span className="p-2 rounded-lg bg-white"><SocialIcons.youtube /></span>
                  <span className="p-2 rounded-lg bg-white"><SocialIcons.x /></span>
                  <span className="p-2 rounded-lg bg-white"><SocialIcons.whatsapp /></span>
                </div>
                <div className="pt-2">
                  <a
                    href={ROUTES.serviceDetail(socialService.slug)}
                    onClick={(e) => nav(e, ROUTES.serviceDetail(socialService.slug))}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#146EF5] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2575FC] transition-colors"
                  >
                    <span>Explore {socialService.shortTitle}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="lg:col-span-6">
                <SocialMediaOrbit />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
