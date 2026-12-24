import React, { useState } from 'react';
import { ArrowUpRight, Clapperboard, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { ABOUT_TEAM_IMAGE, AGENCY_LOCATION, OFFICE_VIDEO_URL, WHY_CHOOSE_ITEMS } from '@/src/content/agencyData';
import FlipText from '@/src/components/ui/FlipText';
import ScrollReveal from '@/src/components/ui/ScrollReveal';
import ParticleRays from '@/src/components/ui/ParticleRays';

import imgStrategy from '@/src/assets/images/hero_agency_studio_1797433601180.jpg';
import imgTeam from '@/src/assets/images/about_creative_team_1797433603684.jpg';
import imgContent from '@/src/assets/images/work_reels_production_1797433601803.jpg';
import imgGrowth from '@/src/assets/images/work_web_platform_1797433602431.jpg';

const ABOUT_PILLAR_IMAGES: Record<string, string> = {
  '01': imgStrategy,
  '02': imgTeam,
  '03': imgContent,
  '04': imgGrowth,
};

const AboutPillarLineLogo: React.FC<{ index: string }> = ({ index }) => {
  switch (index) {
    case '01':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2.1" />
          <path d="M29.5 18.5L26 26L18.5 29.5L22 22L29.5 18.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="1.8" fill="currentColor" />
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <circle cx="19" cy="18" r="5" stroke="currentColor" strokeWidth="2.1" />
          <path d="M9.5 36C9.5 30.8 13.7 27 19 27C24.3 27 28.5 30.8 28.5 36" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="31.5" cy="20" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M30 28C34.4 28.5 38 31.8 38 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect x="8" y="12" width="32" height="24" rx="5" stroke="currentColor" strokeWidth="2.1" />
          <path d="M8 19H40" stroke="currentColor" strokeWidth="2" />
          <path d="M21 24.5L29 28.5L21 32.5V24.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case '04':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
          <path d="M9 35L19 25L26 30L39 14" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 14H39V22" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 40H38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activePillar, setActivePillar] = useState<string | null>(null);

  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20">
      {/* Header with Creative ParticleRays + Orbital Constellation Backdrop */}
      <section className="relative overflow-hidden bg-[#050E1F] text-white py-16 sm:py-24 border-b border-white/10">
        {/* Masked Architectural Grid + Aurora Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px), linear-gradient(to right, rgba(59, 137, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 137, 255, 0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px, 56px 56px, 56px 56px',
            WebkitMaskImage: 'radial-gradient(ellipse at 65% 45%, #000 18%, transparent 78%)',
            maskImage: 'radial-gradient(ellipse at 65% 45%, #000 18%, transparent 78%)',
          }}
        />
        <div className="absolute inset-0 z-0 opacity-65 pointer-events-none">
          <ParticleRays
            color="#146ef5"
            particleColor="#ff9270"
            angle={-8}
            spread={1.1}
            particleCount={5500}
            sparkle={0.65}
            rippleStrength={0.75}
            intro
            intensity={0.48}
            length={1}
            originX={0.78}
            rayCount={10}
            particleSize={0.95}
            speed={0.85}
            hoverRadius={0.14}
            rippleSpeed={0.9}
            introDuration={1.4}
            lightMode={false}
          />
        </div>

        {/* Floating Orbital Halo Accent on Right */}
        <div aria-hidden="true" className="pointer-events-none absolute right-[-6%] top-1/2 -translate-y-1/2 z-0 h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] opacity-60">
          <div className="absolute inset-0 rounded-full border border-dashed border-[#3B89FF]/25 animate-[spin_58s_linear_infinite]">
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#5EA2FF] shadow-[0_0_12px_#5EA2FF]" />
          </div>
          <div className="absolute inset-12 rounded-full border border-[#FF9270]/20 animate-[spin_38s_linear_infinite_reverse]">
            <span className="absolute bottom-[14%] right-[8%] h-1.5 w-1.5 rounded-full bg-[#FF9270] shadow-[0_0_10px_#FF9270]" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#3B89FF]/35 bg-[#146EF5]/15 px-3.5 py-1 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#5EA2FF]" aria-hidden="true" />
                <span className="font-mono text-[11px] text-[#7AB8FF] uppercase tracking-wider">About Us</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06]">
                <FlipText duration={2.8} loop={false}>
                  We build digital growth engines for ambitious brands.
                </FlipText>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Headquartered in {AGENCY_LOCATION}, Grow-Up Digital Marketing Agency brings together brand strategists, cinema reel creators, full-stack web engineers, and performance buyers.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 sm:p-7 shadow-[0_24px_60px_rgba(2,8,22,0.55)] space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5EA2FF]">Studio DNA</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {[
                    { icon: Clapperboard, title: 'In-House Cinema Lab', detail: '4K vertical reels & brand films shot end-to-end' },
                    { icon: TrendingUp, title: 'Performance Accountability', detail: 'Every campaign tracked strictly on lead quality & ROAS' },
                    { icon: Layers, title: 'Unified Execution', detail: 'Strategy, content, web, and paid media under one roof' },
                  ].map((dna) => {
                    const Icon = dna.icon;
                    return (
                      <div key={dna.title} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#050E1F]/55 p-3.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#146EF5]/20 text-[#5EA2FF] shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-bold text-white">{dna.title}</p>
                          <p className="text-xs text-slate-300 mt-0.5 leading-snug">{dna.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Visual & Vision/Mission with Subtle Creative Background */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(20, 110, 245, 0.1) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#EBF3FF] blur-3xl opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-[-8%] h-[360px] w-[360px] rounded-full bg-[#FFF2EC] blur-3xl opacity-75"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="relative overflow-hidden rounded-3xl bg-[#050E1F] text-white p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(5,14,31,0.18)] border border-white/10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#146EF5]/20 blur-3xl"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[420px] overflow-hidden rounded-2xl border border-white/15 bg-[#08152E] aspect-[7/8] shadow-[0_20px_48px_rgba(0,0,0,0.45)]">
                  <video
                    src={OFFICE_VIDEO_URL}
                    poster={ABOUT_TEAM_IMAGE}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover object-center scale-[1.13]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#3B89FF]/35 bg-[#146EF5]/15 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7AAEFF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B89FF]" aria-hidden="true" />
                  <span>Grow-Up Studio HQ · {AGENCY_LOCATION}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.12]">
                  Inside our Amravati creative & performance workspace.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  From campaign war-rooms and 4K reel pre-production to performance ad optimization and web engineering, every client sprint runs out of our dedicated studio in Amravati.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-200 flex items-center gap-2">
                    <Clapperboard className="w-4 h-4 text-[#5EA2FF] shrink-0" aria-hidden="true" />
                    <span>In-House Reel Desk</span>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-200 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#5EA2FF] shrink-0" aria-hidden="true" />
                    <span>Live Ad Analytics</span>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-200 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#5EA2FF] shrink-0" aria-hidden="true" />
                    <span>Brand Design Pod</span>
                  </div>
                </div>
                <div className="pt-2">
                  <a
                    href="/audit"
                    onClick={(e) => nav(e, '/audit')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#146EF5] hover:bg-[#0F5AD0] px-5 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Book a Studio Discovery Call</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200/80 pt-12">
            <div className="rounded-3xl border border-slate-200/90 bg-white/90 p-7 sm:p-8 shadow-sm">
              <p className="font-mono text-xs font-semibold text-[#146EF5] uppercase tracking-wider">Our Vision</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#050E1F]">
                Make studio-grade digital growth accessible to regional and national challengers.
              </h2>
              <ScrollReveal
                mode="enter"
                splitBy="words"
                baseOpacity={0.3}
                baseRotation={0}
                textClassName="mt-4 text-sm sm:text-base text-slate-600 font-normal leading-relaxed"
              >
                Too many businesses burn budgets on disconnected freelancers and vanity metrics. We exist to give founders one cohesive team accountable to revenue, brand trust, and speed.
              </ScrollReveal>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white/90 p-7 sm:p-8 shadow-sm">
              <p className="font-mono text-xs font-semibold text-[#146EF5] uppercase tracking-wider">Our Mission</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#050E1F]">
                Pair high-retention creative content with rigorous conversion engineering.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Every reel we shoot, every React interface we ship, and every Meta or Google ad we launch is measured against real pipeline outcomes—qualified leads, booked appointments, and profitable ROAS.
              </p>
            </div>
          </div>

          {/* Why Choose Us Interactive Hover-Reveal Cards */}
          <div>
            <div className="mb-10">
              <p className="font-mono text-xs font-semibold text-[#146EF5] uppercase tracking-wider">Our Edge</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#050E1F]">Why Choose Grow-Up Digital</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const bgImg = ABOUT_PILLAR_IMAGES[item.index] || imgStrategy;
                const isTouchActive = activePillar === item.index;

                return (
                  <div key={item.index} className="relative pt-7 flex flex-col items-center">
                    {/* Top connector track stem */}
                    <div
                      className="pointer-events-none absolute top-0 inset-x-0 hidden md:flex flex-col items-center"
                      aria-hidden="true"
                    >
                      <div className="h-1.5 w-full bg-[#146EF5]/15 rounded-full" />
                      <span className="-mt-2.5 h-3.5 w-3.5 rounded-sm bg-[#146EF5] ring-4 ring-white" />
                      <span className="h-4 border-l-2 border-dashed border-[#146EF5]/45" />
                    </div>

                    <article
                      onClick={() => {
                        if (window.matchMedia('(pointer: coarse)').matches) {
                          setActivePillar((prev) => (prev === item.index ? null : item.index));
                        }
                      }}
                      className={`group relative w-full h-full min-h-[340px] overflow-hidden rounded-3xl bg-white border border-slate-200/90 shadow-[0_14px_40px_rgba(5,14,31,0.06)] hover:shadow-[0_24px_56px_rgba(5,14,31,0.22)] hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between items-center text-center pt-9 px-7 pb-0 ${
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

                      {/* Top Line-Art SVG Badge + Title + Copy */}
                      <div className="relative z-10 flex flex-col items-center">
                        <div
                          className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 shadow-xs ${
                            isTouchActive
                              ? 'bg-[#146EF5] text-white scale-105'
                              : 'bg-[#EBF3FF] text-[#050E1F] group-hover:bg-[#146EF5] group-hover:text-white group-hover:scale-105'
                          }`}
                        >
                          <AboutPillarLineLogo index={item.index} />
                        </div>

                        <h3
                          className={`mt-6 font-display text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${
                            isTouchActive ? 'text-white' : 'text-[#050E1F] group-hover:text-white'
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p
                          className={`mt-3 text-sm leading-relaxed max-w-md transition-colors duration-300 ${
                            isTouchActive ? 'text-slate-200' : 'text-slate-600 group-hover:text-slate-200'
                          }`}
                        >
                          {item.description}
                        </p>

                        <span
                          className={`mt-4 inline-flex items-center rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold transition-colors duration-300 ${
                            isTouchActive
                              ? 'bg-white/15 text-[#7AB8FF]'
                              : 'bg-[#F4F7FC] text-[#146EF5] group-hover:bg-white/15 group-hover:text-[#7AB8FF]'
                          }`}
                        >
                          {item.subtitle}
                        </span>
                      </div>

                      {/* Bottom Flush Dome Pill */}
                      <div className="relative z-10 mt-7 inline-flex items-center gap-2 rounded-t-full bg-[#146EF5] px-8 py-2.5 text-sm font-semibold text-white shadow-[0_-4px_18px_rgba(20,110,245,0.28)]">
                        <span>Edge {item.index}</span>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-[#050E1F] text-white p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-white/10 shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#146EF5]/25 blur-3xl"
            />
            <div className="relative z-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">Work with our team</h2>
              <p className="mt-2 text-sm text-slate-300 max-w-lg">
                Start with a complimentary audit of your website, social channels, and ad accounts.
              </p>
            </div>
            <a
              href="/audit"
              onClick={(e) => nav(e, '/audit')}
              className="relative z-10 inline-flex items-center gap-2 rounded-xl bg-[#146EF5] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#2575FC] transition-colors whitespace-nowrap shadow-[0_12px_30px_rgba(20,110,245,0.35)]"
            >
              <span>Book Free Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
