import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  X,
} from 'lucide-react';
import {
  ABOUT_TEAM_IMAGE,
  OFFICE_VIDEO_URL,
  AGENCY_EMAIL,
  AGENCY_LOCATION,
  DEFAULT_WHATSAPP_MESSAGE,
  FOUNDER_INFO,
  HERO_POSTER_IMAGE,
  HERO_VIDEO_URL,
  MOBILE_HERO_VIDEO_URL,
  INDUSTRIES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PORTFOLIO_ITEMS,
  SERVICES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  WHY_CHOOSE_ITEMS,
  ClientReview,
} from '@/src/content/agencyData';
import MorphText from '@/src/components/ui/MorphText';
import FlipText from '@/src/components/ui/FlipText';
import TextLoop from '@/src/components/ui/TextLoop';
import ScrollFloat from '@/src/components/ui/ScrollFloat';
import ScrollReveal from '@/src/components/ui/ScrollReveal';
import ScrollStack, { ScrollStackItem } from '@/src/components/ui/ScrollStack';
import { CylinderCarousel, CylinderCarouselImage } from '@/src/components/ui/CylinderCarousel';
import TiltedCard, { TiltedCardLayer } from '@/src/components/ui/TiltedCard';
import { SocialIcons, SocialMediaOrbit } from '@/src/components/ui/SocialMediaOrbit';
import { ServiceBookCard } from '@/src/components/ui/ServiceBookCard';
import ScrollVelocity from '@/src/components/ui/ScrollVelocity';
import LightRays from '@/src/components/ui/LightRays';
import LaserFlow from '@/src/components/ui/LaserFlow';
import ParticleRays from '@/src/components/ui/ParticleRays';
import { ReviewMarqueeSection } from '@/src/components/sections/ReviewMarqueeSection';
import { ContactAuditForm } from '@/src/components/sections/ContactAuditForm';
import { ViewportVideo } from '@/src/components/ui/ViewportVideo';
import { ROUTES } from '@/src/lib/routes';
import orbyteLogo from '@/src/assets/images/orbyte-logo.jpg';

interface HomePageProps {
  onNavigate: (path: string) => void;
  reviews: ClientReview[];
  onAddReview: (
    review: Omit<ClientReview, 'id' | 'createdAt'> & Partial<Pick<ClientReview, 'id' | 'createdAt'>>
  ) => void;
  whatsappMessage?: string;
}

const WHY_CHOOSE_BG: Record<string, string> = {
  '01': 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
  '02': 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
  '03': 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
  '04': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
};

const FOUNDER_STUDIO_PILLARS = [
  {
    code: '01',
    label: 'Strategy Lab',
    headline: 'Audience mapping & funnel architecture built before ad spend.',
    tags: ['Brand Positioning', 'Offer Hooks', 'Competitor Teardown'],
    accent: 'from-[#146EF5]/25 via-[#3B89FF]/15 to-transparent',
    route: ROUTES.services,
    cta: 'Explore Strategy',
  },
  {
    code: '02',
    label: '4K Reels Studio',
    headline: 'High-retention cinema shoots edited for instant feed stops.',
    tags: ['Hook Scripting', 'Motion Graphics', 'Color Grading'],
    accent: 'from-[#5501E5]/25 via-[#5EA2FF]/15 to-transparent',
    route: ROUTES.work,
    cta: 'Watch Case Reels',
  },
  {
    code: '03',
    label: 'Performance Scale',
    headline: 'Precision Meta & Google campaigns engineered for qualified leads.',
    tags: ['Creative Testing', 'WhatsApp Routing', 'ROAS Tracking'],
    accent: 'from-[#FF9270]/25 via-[#146EF5]/15 to-transparent',
    route: '/audit',
    cta: 'Get Ad Audit',
  },
  {
    code: '04',
    label: 'Social & Web Craft',
    headline: 'Fast landing pages paired with always-on brand storytelling.',
    tags: ['Conversion UI', 'Monthly Grid', 'Creator Collabs'],
    accent: 'from-[#3B89FF]/25 via-[#FF9270]/15 to-transparent',
    route: ROUTES.about,
    cta: 'Meet The Studio',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, reviews, onAddReview, whatsappMessage }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoSurfaceRef = useRef<HTMLDivElement | null>(null);
  const [selectedPortfolioCard, setSelectedPortfolioCard] = useState<CylinderCarouselImage | null>(null);
  const [isClosingPortfolioCard, setIsClosingPortfolioCard] = useState(false);
  const [founderPillarIdx, setFounderPillarIdx] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const [isDesktopHero, setIsDesktopHero] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  );

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const updateDesktop = () => setIsDesktopHero(mqDesktop.matches);
    updateDesktop();
    if (mqDesktop.addEventListener) {
      mqDesktop.addEventListener('change', updateDesktop);
      return () => mqDesktop.removeEventListener('change', updateDesktop);
    }
    mqDesktop.addListener?.(updateDesktop);
    return () => mqDesktop.removeListener?.(updateDesktop);
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
    heroRef.current.style.setProperty('--hx', `${x}%`);
    heroRef.current.style.setProperty('--hy', `${y}%`);
  };

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener?.(update);
    return () => mq.removeListener?.(update);
  }, []);

  const closePortfolioCard = () => {
    if (isClosingPortfolioCard) return;
    setIsClosingPortfolioCard(true);
    window.setTimeout(() => {
      setSelectedPortfolioCard(null);
      setIsClosingPortfolioCard(false);
    }, 220);
  };

  useEffect(() => {
    if (!selectedPortfolioCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePortfolioCard();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPortfolioCard]);

  const cylinderImages: CylinderCarouselImage[] = PORTFOLIO_ITEMS.map((item) => ({
    src: item.image,
    videoSrc: item.video,
    alt: item.title,
    title: item.title,
    metric: item.metric,
    description: item.summary,
    slug: item.slug,
  }));

  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* 1. HERO SECTION (Interactive Split Studio Stage: Left Editorial + Right LaserFlow Video Box) */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        className="relative min-h-[640px] lg:min-h-[96svh] flex flex-col justify-center overflow-hidden bg-[#050E1F] text-white pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-14"
        style={{ '--hx': '72%', '--hy': '42%' } as React.CSSProperties}
      >
        {/* Architectural Dot-Grid + Masked Ambient Glow Behind Left Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px), linear-gradient(to right, rgba(59, 137, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 137, 255, 0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px, 56px 56px, 56px 56px',
            WebkitMaskImage: 'radial-gradient(ellipse at 26% 42%, #000 18%, transparent 72%)',
            maskImage: 'radial-gradient(ellipse at 26% 42%, #000 18%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(640px circle at var(--hx, 72%) var(--hy, 42%), rgba(20, 110, 245, 0.18), rgba(5, 14, 31, 0) 65%), radial-gradient(ellipse at 18% 34%, rgba(85, 1, 229, 0.2) 0%, rgba(5, 14, 31, 0) 54%)',
          }}
        />

        {/* Kinetic Aurora Nebula & Orbital Studio Halo Behind Left Typography */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {/* Slow-Drifting Cobalt/Indigo/Coral Aurora */}
          <div
            className="gu-aurora-drift absolute -left-24 top-12 h-[420px] w-[420px] sm:h-[540px] sm:w-[540px] rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 38% 42%, rgba(20, 110, 245, 0.48), rgba(85, 1, 229, 0.28) 46%, rgba(255, 146, 112, 0.12) 72%, transparent 82%)',
            }}
          />

          {/* Orbital Studio Rings & Luminous Nodes */}
          <div className="absolute left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-[4%] top-[10%] lg:top-[12%] h-[380px] w-[380px] sm:h-[500px] sm:w-[500px] opacity-65">
            <div className="absolute inset-0 rounded-full border border-dashed border-[#3B89FF]/20 animate-[spin_64s_linear_infinite]">
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#5EA2FF] shadow-[0_0_14px_#5EA2FF]" />
              <span className="absolute bottom-[14%] right-[9%] h-1.5 w-1.5 rounded-full bg-[#FF9270] shadow-[0_0_12px_#FF9270]" />
            </div>
            <div className="absolute inset-10 rounded-full border border-[#5EA2FF]/15 animate-[spin_42s_linear_infinite_reverse]">
              <span className="absolute top-[18%] left-[7%] h-1.5 w-1.5 rounded-full bg-[#A5CCFF] shadow-[0_0_10px_#A5CCFF]" />
            </div>
            <div className="absolute inset-24 rounded-full border border-white/[0.06]" />
          </div>

          {/* Faint Editorial Watermark */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute left-6 top-[16%] font-display font-extrabold text-[8.5rem] leading-none tracking-tighter text-white/[0.025] select-none"
          >
            GROW-UP
          </span>
        </div>

        {/* LaserFlow Beam Falling From Top & Splashing Over the Hero Video Box */}
        <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
          <LaserFlow
            surfaceRef={videoSurfaceRef}
            beamPosition={isDesktopHero ? 0.74 : 0.82}
            color="#3847ff"
            intensity={isDesktopHero ? 1.15 : 0.95}
            flare={isDesktopHero ? 1.2 : 1.05}
            spread={1.4}
            spill={0.85}
            fog={0.18}
            dust={1.3}
            beamWidth={isDesktopHero ? 1.35 : 1.15}
            streaks={1.25}
            dots={0.85}
            pulse={1.0}
            speed={0.85}
            seed={3}
            mouseInteraction={isDesktopHero}
            intro
          />
        </div>

        <div className="relative mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Side: Aesthetic Editorial Typography, MorphText & CTAs (z-30 above beam mist) */}
            <div
              className="relative z-30 lg:col-span-5 text-left flex flex-col items-start pr-6 sm:pr-10 lg:pr-0 rounded-3xl lg:rounded-none"
              style={
                !isDesktopHero
                  ? {
                    background:
                      'radial-gradient(ellipse at 25% 45%, rgba(5, 14, 31, 0.78) 0%, rgba(5, 14, 31, 0.48) 62%, rgba(5, 14, 31, 0) 95%)',
                  }
                  : undefined
              }
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#5EA2FF]/35 bg-[#071530]/85 bg-gradient-to-r from-[#146EF5]/20 via-[#5501E5]/15 to-white/[0.04] px-4 py-1.5 mb-5 shadow-[0_0_28px_rgba(20,110,245,0.24)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3B89FF] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7AB8FF]" />
                </span>
                <span className="text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-slate-100">
                  Amravati’s Creative Growth Studio
                </span>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.04] [text-shadow:0_2px_18px_rgba(5,14,31,0.95)]"
                style={{ fontSize: 'clamp(2.05rem, 3.35vw, 3.35rem)', textWrap: 'balance' }}
              >
                Digital Marketing Services
                <span className="mt-1 block font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#5EA2FF] via-[#B4D7FF] to-[#FFD1B8] leading-[1.06] [text-shadow:none] drop-shadow-[0_2px_14px_rgba(5,14,31,0.9)]">
                  that drive Real Business Results.
                </span>
              </h1>

              {/* Crisp Inline MorphText Focus Bar */}
              <div className="mt-5 inline-flex flex-wrap items-center justify-start gap-3 rounded-2xl border border-white/15 bg-[#071530]/85 px-4 py-2.5 shadow-[0_8px_28px_rgba(2,8,22,0.55)]">
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#7AB8FF]">
                  Engineered for
                </span>
                <span className="h-4 w-px bg-white/15" aria-hidden="true" />
                <MorphText
                  words={['STRATEGY', '4K REELS', 'WEBSITES', 'PERFORMANCE']}
                  interval={2400}
                  align="left"
                  fontSize="clamp(1.25rem, 2.05vw, 1.65rem)"
                  textClassName="text-white tracking-wider"
                />
              </div>

              <p className="mt-5 max-w-lg text-sm sm:text-base text-slate-200 leading-relaxed [text-shadow:0_2px_14px_rgba(5,14,31,0.95)]">
                We partner with ambitious brands to craft scroll-stopping reels, conversion-focused websites, and ROI-driven Meta & Google ad engines.
              </p>

              {/* Primary & Secondary CTA */}
              <div className="mt-7 flex flex-wrap items-center justify-start gap-4">
                <a
                  href="/audit"
                  onClick={(e) => nav(e, '/audit')}
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-gradient-to-r from-[#146EF5] to-[#2575FC] px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(20,110,245,0.45)] hover:shadow-[0_18px_44px_rgba(59,137,255,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
                >
                  <span>Get Free Business Audit</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>

                <a
                  href={ROUTES.work}
                  onClick={(e) => nav(e, ROUTES.work)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl border border-white/20 bg-white/[0.04] px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-[#3B89FF]/60 transition-all duration-200 whitespace-nowrap"
                >
                  <span>View Our Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              {/* Subtle Studio Capability Micro-Badges */}
              <div className="mt-6 flex flex-wrap items-center justify-start gap-x-5 gap-y-2 text-[11px] font-mono text-slate-300/90 [text-shadow:0_2px_12px_rgba(5,14,31,0.95)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B89FF]" aria-hidden="true" />
                  In-House 4K Studio
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF9270]" aria-hidden="true" />
                  Meta & Google Growth
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Amravati · Pan-India
                </span>
              </div>
            </div>

            {/* Right Side: Target Video Box for LaserFlow Splash & Corner Spill */}
            <div className="relative z-10 lg:col-span-7 w-full lg:mt-8">
              <div
                ref={videoSurfaceRef}
                className="relative w-full max-w-[340px] sm:max-w-[380px] md:max-w-none mx-auto overflow-hidden rounded-[22px] border border-white/15 bg-[#080d1d] p-1.5 sm:p-2 shadow-[0_28px_80px_rgba(2,8,22,0.85)]"
              >
                <div className="relative overflow-hidden rounded-[16px] bg-[#071329] aspect-[9/16] md:aspect-[16/9]">
                  {HERO_VIDEO_URL ? (
                    <ViewportVideo
                      key={isMobileViewport ? 'mobile-hero-video' : 'desktop-hero-video'}
                      src={isMobileViewport ? MOBILE_HERO_VIDEO_URL : HERO_VIDEO_URL}
                      poster={HERO_POSTER_IMAGE}
                      eager
                      rootMargin="0px"
                      className="h-full w-full object-contain md:object-cover"
                    />
                  ) : (
                    <img
                      src={HERO_POSTER_IMAGE}
                      alt="Grow-Up Digital Marketing Agency Creative Studio"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover animate-hero-pan"
                    />
                  )}

                  {/* Cinema Viewfinder Corner Accents */}
                  <span className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-white/35 rounded-tl-sm" aria-hidden="true" />
                  <span className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-white/35 rounded-tr-sm" aria-hidden="true" />
                  <span className="pointer-events-none absolute bottom-10 left-3 h-4 w-4 border-b-2 border-l-2 border-white/35 rounded-bl-sm" aria-hidden="true" />
                  <span className="pointer-events-none absolute bottom-10 right-3 h-4 w-4 border-b-2 border-r-2 border-white/35 rounded-br-sm" aria-hidden="true" />

                  {/* Live Reel Tag */}
                  <div className="pointer-events-none absolute top-3.5 left-4 inline-flex items-center gap-2 rounded-full bg-[#050E1F]/75 border border-white/15 px-2.5 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-slate-100">
                      Studio Reel
                    </span>
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050E1F]/80 via-[#050E1F]/25 to-transparent" />
                  <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-slate-200/90">
                    <span>GrowUp Digital</span>
                    <span className="text-[#68A8FF]">Amravati · India</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Bottom Hero Capability Dock */}
          <div className="relative z-30 mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { idx: '01', label: 'Performance Ads', sub: 'Meta & Google Scale', target: '#services' },
              { idx: '02', label: '4K Brand Reels', sub: 'Retention-First Shoots', target: '#work' },
              { idx: '03', label: 'Social Engines', sub: 'Authority & Inbound DMs', target: '#services' },
              { idx: '04', label: 'Brand Systems', sub: 'Identity & High-CTR Design', target: '#industries' },
            ].map((pill) => (
              <a
                key={pill.idx}
                href={pill.target}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(pill.target)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 hover:border-[#3B89FF]/55 hover:bg-white/[0.06] transition-all duration-200 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#5EA2FF]">{pill.idx}</span>
                    <span className="font-display text-sm font-bold text-white truncate">{pill.label}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">{pill.sub}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#5EA2FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CURVED TEXT LOOP MARQUEE (Inspired by reference) */}
      <section className="bg-[#050E1F] py-2 sm:py-4 border-y border-white/10 overflow-hidden" aria-label="Core Capabilities Ribbon">
        <TextLoop
          text="DIGITAL MARKETING ✦ WEBSITE DEVELOPMENT ✦ SOCIAL MEDIA ✦ REELS & VIDEO ✦ BRANDING ✦ PERFORMANCE ADS"
          shape="wave"
          speed={85}
          curviness={34}
          fontSize={34}
          fontWeight={800}
          letterSpacing={2}
          ribbon
          ribbonColor="#146EF5"
          ribbonWidth={68}
          cross
          crossColor="#0A1E44"
          crossAngle={8}
          edgeFade={0.2}
          pauseOnHover
        />
      </section>

      {/* FOUNDER SPOTLIGHT (Compact Left Portrait + Name/Role + Creative Studio Console on Right) */}
      <section
        className="relative overflow-hidden bg-[#050E1F] text-white py-14 sm:py-20 border-b border-white/10"
        aria-label="Founder Spotlight"
      >
        {/* Low-Intensity ParticleRays Interactive WebGL2 Backdrop */}
        <div className="absolute inset-0 z-0 opacity-75">
          <ParticleRays
            color="#5501e5"
            particleColor="#ff9270"
            angle={0}
            spread={1}
            particleCount={6500}
            sparkle={0.65}
            rippleStrength={0.6}
            intro
            intensity={0.42}
            length={1}
            originX={0.28}
            rayCount={10}
            particleSize={0.9}
            speed={0.8}
            hoverRadius={0.14}
            rippleSpeed={0.9}
            introDuration={1.6}
            lightMode={false}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Side: Framed Founder Photo (Larger Full Fit) + Name Above & Founder and CEO Beside It */}
            <div className="lg:col-span-6 flex flex-row items-center gap-3.5 sm:gap-7">
              <div className="relative shrink-0 w-36 h-56 sm:w-64 sm:h-[360px] lg:w-72 lg:h-[420px] rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#0F244C]/90 via-[#091834]/95 to-[#050E1F] pt-3 px-1.5 sm:px-2 shadow-[0_20px_48px_rgba(0,0,0,0.55)]">
                <img
                  src={FOUNDER_INFO.image}
                  alt={`${FOUNDER_INFO.name} — ${FOUNDER_INFO.title}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] select-none"
                  draggable={false}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#050E1F] via-[#050E1F]/55 to-transparent"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                  {FOUNDER_INFO.name}
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#7AAEFF] leading-snug">
                  {FOUNDER_INFO.title}
                </p>
                <p className="text-[11px] sm:text-xs font-mono text-slate-400 pt-3">
                  {FOUNDER_INFO.location}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2.5 max-w-full">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] hover:border-[#FF9270]/50 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-slate-200 transition-colors"
                  >
                    <span className="shrink-0">
                      <SocialIcons.instagram />
                    </span>
                    <span className="min-w-0 break-all sm:break-normal">{INSTAGRAM_HANDLE}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Remaining Space: Interactive Creative Studio Command Deck */}
            <div className="lg:col-span-6">
              {(() => {
                const activePillar = FOUNDER_STUDIO_PILLARS[founderPillarIdx] || FOUNDER_STUDIO_PILLARS[0];
                return (
                  <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#08152E]/85 backdrop-blur-md p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-gradient-to-br ${activePillar.accent} blur-3xl transition-all duration-500`}
                    />

                    {/* Top Bar + Interactive Studio Pillar Tabs */}
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                      <div className="inline-flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#3B89FF] animate-pulse" aria-hidden="true" />
                        <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#7AAEFF]">
                          Creative Growth Engine
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Studio Craft Pillars">
                        {FOUNDER_STUDIO_PILLARS.map((pillar, idx) => {
                          const isActive = idx === founderPillarIdx;
                          return (
                            <button
                              key={pillar.code}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              onClick={() => setFounderPillarIdx(idx)}
                              className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-all duration-200 cursor-pointer ${isActive
                                ? 'bg-[#146EF5] text-white shadow-[0_0_20px_rgba(20,110,245,0.45)]'
                                : 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.1] hover:text-white border border-white/10'
                                }`}
                            >
                              {pillar.code} · {pillar.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Active Interactive Preview Content */}
                    <div className="relative z-10 pt-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                      <div className="sm:col-span-8 space-y-3">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                          {activePillar.headline}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {activePillar.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-slate-200"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FF9270]" aria-hidden="true" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="sm:col-span-4 flex flex-col sm:items-end justify-between gap-3">
                        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2">
                          <SocialIcons.instagram />
                          <SocialIcons.youtube />
                          <SocialIcons.linkedin />
                          <SocialIcons.whatsapp />
                        </div>
                        <a
                          href={activePillar.route}
                          onClick={(e) => nav(e, activePillar.route)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#050E1F] hover:bg-[#EBF3FF] px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
                        >
                          <span>{activePillar.cta}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US + WHY CHOOSE GROW-UP DIGITAL */}
      <section id="about" className="py-20 sm:py-28 bg-white text-[#050E1F]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs font-medium tracking-wide text-[#146EF5] uppercase">
                01. About Grow-Up Digital
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.1] text-[#050E1F]">
                <FlipText duration={3.2} loop={false}>
                  Creative craft meets measurable scale.
                </FlipText>
              </h2>

              <ScrollReveal
                mode="enter"
                splitBy="words"
                effect="fade"
                stagger={0.03}
                baseOpacity={0.25}
                baseRotation={0}
                enableBlur={!isMobileViewport}
                blurStrength={isMobileViewport ? 0 : 3}
                textClassName="text-base sm:text-lg text-slate-600 font-normal leading-relaxed"
              >
                Based in Amravati and serving growth-minded businesses across India, Grow-Up Digital blends studio-grade video production, custom web engineering, and disciplined performance marketing into one cohesive growth partner.
              </ScrollReveal>

              <div className="pt-2">
                <a
                  href={ROUTES.about}
                  onClick={(e) => nav(e, ROUTES.about)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#146EF5] hover:text-[#050E1F] transition-colors"
                >
                  <span>Read our story & mission</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[440px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#146EF5]/15 via-[#3B89FF]/5 to-transparent blur-xl"
                />
                <div className="relative rounded-[1.75rem] bg-[#050E1F] p-2 shadow-[0_24px_56px_rgba(5,14,31,0.18)] border border-slate-200/80">
                  <div className="relative overflow-hidden rounded-[1.25rem] bg-[#050E1F] aspect-[7/8]">
                    <ViewportVideo
                      src={OFFICE_VIDEO_URL}
                      poster={ABOUT_TEAM_IMAGE}
                      className="h-full w-full object-cover object-center scale-[1.13]"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[1.25rem]" />
                    <div className="pointer-events-none absolute bottom-3 left-3.5 inline-flex items-center gap-2 rounded-full bg-[#050E1F]/75 border border-white/15 px-3 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#3B89FF]" aria-hidden="true" />
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-white">
                        Grow-Up HQ · Amravati
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Why Choose Grow-Up Digital (ScrollStack) */}
          <div className="mt-20 sm:mt-28">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs font-medium tracking-wide text-[#146EF5] uppercase">
                02. Why Choose Grow-Up Digital
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#050E1F]">
                Four pillars behind every campaign we ship.
              </h3>
            </div>

            <ScrollStack itemDistance={28} itemStackDistance={16} stackPosition="16%" holdDistance={32}>
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const isDark = idx % 2 === 0;
                const bgImg = WHY_CHOOSE_BG[item.index] || WHY_CHOOSE_BG['01'];
                return (
                  <ScrollStackItem
                    key={item.index}
                    itemClassName={
                      isDark
                        ? 'relative overflow-hidden bg-[#07152D] text-white border border-white/15 p-7 sm:p-10 shadow-xl'
                        : 'relative overflow-hidden bg-[#F4F7FC] text-[#050E1F] border border-slate-200 p-7 sm:p-10 shadow-lg'
                    }
                  >
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
                      <img
                        src={bgImg}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center brightness-105 contrast-105"
                      />
                      <div
                        className={
                          isDark
                            ? 'absolute inset-0 bg-gradient-to-r from-[#050E1F]/88 via-[#050E1F]/68 to-[#050E1F]/48'
                            : 'absolute inset-0 bg-gradient-to-r from-[#F4F7FC]/92 via-[#F4F7FC]/80 to-[#F4F7FC]/62'
                        }
                      />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-2 max-w-2xl">
                        <div className="flex items-center gap-3">
                          <span
                            className={`font-mono text-sm font-semibold tabular-nums ${
                              isDark ? 'text-[#8AC0FF]' : 'text-[#146EF5]'
                            }`}
                          >
                            {item.index}.
                          </span>
                          <h4 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                            {item.title}
                          </h4>
                        </div>
                        <p className={isDark ? 'text-sm font-medium text-[#7AB8FF]' : 'text-sm font-semibold text-[#146EF5]'}>
                          {item.subtitle}
                        </p>
                        <p
                          className={
                            isDark
                              ? 'text-sm sm:text-base text-slate-100 leading-relaxed pt-1 [text-shadow:0_1px_10px_rgba(5,14,31,0.9)]'
                              : 'text-sm sm:text-base text-slate-800 font-medium leading-relaxed pt-1'
                          }
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollStackItem>
                );
              })}
            </ScrollStack>
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES OVERVIEW + SOCIAL MEDIA PLATFORM ORBIT */}
      <section id="services" className="py-20 sm:py-24 bg-[#F4F7FC] border-y border-slate-200/80">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs font-medium tracking-wide text-[#146EF5] uppercase">
                03. Our Services
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050E1F]">
                Full-stack growth capabilities.
              </h2>
            </div>
            <a
              href={ROUTES.services}
              onClick={(e) => nav(e, ROUTES.services)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#146EF5] hover:text-[#050E1F] transition-colors whitespace-nowrap"
            >
              <span>Explore all services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceBookCard
                key={service.slug}
                service={service}
                onNavigate={nav}
              />
            ))}
          </div>

          {(() => {
            const socialService = SERVICES.find((s) => s.highlightSocial);
            if (!socialService) return null;
            return (
              <article className="mt-8 rounded-3xl bg-[#050E1F] text-white border border-white/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#146EF5]/60 transition-colors shadow-xl">
                <div className="lg:col-span-6 space-y-4">
                  <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">Service Spotlight</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {socialService.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{socialService.summary}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-1" aria-label="Supported Social Platforms">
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
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B89FF] hover:text-white transition-colors"
                    >
                      <span>View service details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <SocialMediaOrbit />
                </div>
              </article>
            );
          })()}
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE (TiltedCard 3D Interactions) */}
      <section id="industries" className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs font-medium tracking-wide text-[#146EF5] uppercase">
                04. Industries We Serve
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050E1F]">
                Tailored growth across sectors.
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-sm">
              Hover or tap any sector card to flip and inspect our industry-specific campaign outcome.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES.map((industry) => (
              <div key={industry.slug} className="w-full">
                <TiltedCard
                  imageSrc={industry.image}
                  altText={industry.title}
                  captionText="Click to flip outcome"
                  containerHeight="350px"
                  containerWidth="100%"
                  imageHeight="350px"
                  imageWidth="100%"
                  rotateAmplitude={10}
                  scaleOnHover={1.03}
                  backContent={
                    <div className="h-full w-full p-6 flex flex-col justify-between bg-[#050E1F] text-white">
                      <div>
                        <p className="font-mono text-xs text-[#3B89FF]">{industry.sector}</p>
                        <h3 className="mt-2 font-display text-xl font-bold">{industry.title}</h3>
                        <p className="mt-3 text-xs text-slate-300 leading-relaxed">{industry.summary}</p>
                      </div>
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Outcome</p>
                        <p className="font-display text-sm font-bold text-[#3B89FF] mt-0.5">{industry.outcome}</p>
                      </div>
                    </div>
                  }
                >
                  <TiltedCardLayer depth={24}>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050E1F] via-[#050E1F]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="font-mono text-[11px] text-[#3B89FF]">{industry.sector}</p>
                      <h3 className="font-display text-lg font-bold mt-1">{industry.title}</h3>
                    </div>
                  </TiltedCardLayer>
                </TiltedCard>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={ROUTES.industries}
              onClick={(e) => nav(e, ROUTES.industries)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#146EF5] hover:text-[#050E1F] transition-colors"
            >
              <span>Explore all industries we serve</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* VELOCITY MARQUEE TRANSITION (Dual-Row Alternating Solid & Outlined Typography) */}
      <section className="bg-[#050E1F] text-white py-10 sm:py-14 border-t border-white/10 overflow-hidden" aria-label="Agency Velocity Ticker">
        <ScrollVelocity
          texts={[
            'DIGITAL MARKETING · WEBSITE DEVELOPMENT · REELS PRODUCTION',
            'BRANDING & DESIGN · PERFORMANCE ADS · SOCIAL MEDIA GROWTH',
          ]}
          velocity={72}
          skewWithVelocity={6}
          scaleWithVelocity={0.07}
          draggable
          outlineAlternate
          fadeEdges
          pauseOnHover
          separator="✦"
          separatorClassName="text-[#146EF5]"
          gap={26}
          numCopies={4}
          fontSize="clamp(1.25rem, 5.5vw, 2rem)"
          className="text-white tracking-tight uppercase"
        />
      </section>

      {/* 6. OUR WORK / PORTFOLIO (LightRays + ScrollFloat + CylinderCarousel) */}
      <section id="work" className="relative py-20 sm:py-28 bg-[#050E1F] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <LightRays
            raysOrigin="top-center"
            raysColor="#5EA2FF"
            raysSpeed={1}
            lightSpread={0.75}
            rayLength={2.8}
            glow={0.75}
            haze={0.28}
            followMouse
            mouseInfluence={0.14}
            rayDensity={1.1}
            tilt={0}
            raySharpness={0.35}
            atmosphere={1}
            intensity={1.15}
            fadeDistance={1}
            saturation={1.1}
            noiseAmount={0}
            distortion={0}
            pulsating={false}
            cursorShadow
            clickPulse
            intro
            lightMode={false}
            opacity={0.95}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <div className="mb-4 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD1B8]/40 bg-[#050E1F]/75 backdrop-blur-md px-4 py-1.5 font-mono text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-[#FFD1B8] shadow-[0_8px_24px_rgba(5,14,31,0.45)]">
                <span className="h-2 w-2 rounded-full bg-[#FF9270]" aria-hidden="true" />
                <span>05. Selected Portfolio</span>
              </span>
            </div>
            <ScrollFloat
              effect="float"
              splitBy="words"
              scrollStart="top 90%"
              scrollEnd="top 50%"
              textClassName="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
            >
              Where Strategy Becomes Pipeline.
            </ScrollFloat>
            <p className="mt-4 text-sm sm:text-base text-slate-300">
              Hover to pause, drag to rotate, or click any project card to inspect the campaign.
            </p>
          </div>

          <div className="w-full py-2">
            <CylinderCarousel
              images={cylinderImages}
              animationDuration={32}
              cardWidth={240}
              cardHeight={320}
              tiltDeg={-7}
              onCardClick={(item) => setSelectedPortfolioCard(item)}
            />
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <a
              href={ROUTES.work}
              onClick={(e) => nav(e, ROUTES.work)}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-xl bg-[#146EF5] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(20,110,245,0.35)] hover:bg-[#2575FC] transition-colors"
            >
              <span>View All Case Studies</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {selectedPortfolioCard && (
          <div
            className={`portfolio-modal fixed inset-0 z-50 flex items-center justify-center bg-[#020817]/85 md:backdrop-blur-md p-4 ${isClosingPortfolioCard ? 'portfolio-modal--closing' : ''}`}
            onClick={closePortfolioCard}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPortfolioCard.title || selectedPortfolioCard.alt}
          >
            <div
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#071329] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closePortfolioCard}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#050E1F]/75 text-white hover:bg-[#146EF5] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="w-full overflow-hidden bg-[#050E1F] flex items-center justify-center p-2 sm:p-3">
                {selectedPortfolioCard.videoSrc ? (
                  <video
                    src={selectedPortfolioCard.videoSrc}
                    poster={selectedPortfolioCard.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    className="w-full max-h-[60vh] object-contain rounded-2xl"
                  />
                ) : (
                  <img
                    src={selectedPortfolioCard.src}
                    alt={selectedPortfolioCard.alt}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[60vh] object-contain rounded-2xl"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                {selectedPortfolioCard.metric && (
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5EA2FF]">
                    {selectedPortfolioCard.metric}
                  </p>
                )}
                <h3 className="font-display text-2xl font-bold text-white">
                  {selectedPortfolioCard.title || selectedPortfolioCard.alt}
                </h3>
                {selectedPortfolioCard.description && (
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {selectedPortfolioCard.description}
                  </p>
                )}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  {selectedPortfolioCard.slug && (
                    <a
                      href={ROUTES.workDetail(selectedPortfolioCard.slug)}
                      onClick={(e) => {
                        setSelectedPortfolioCard(null);
                        nav(e, ROUTES.workDetail(selectedPortfolioCard.slug!));
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#146EF5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2575FC] transition-colors"
                    >
                      <span>Open Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={closePortfolioCard}
                    className="inline-flex items-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 7. TESTIMONIALS MARQUEE + ADD YOUR REVIEW */}
      <ReviewMarqueeSection reviews={reviews} onAddReview={onAddReview} />

      {/* 8. FREE BUSINESS AUDIT & CONTACT US (Midnight Studio Stage + Crisp Form) */}
      <section id="contact" className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-[#050E1F] text-white p-7 sm:p-10 flex flex-col justify-between shadow-[0_24px_60px_rgba(5,14,31,0.18)] border border-white/10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#146EF5]/25 blur-3xl"
              />
              <div className="relative z-10 space-y-5">
                <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#5EA2FF] uppercase">
                  06. Contact & Free Audit
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.08]">
                  Ready to scale your brand?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Request a tailored digital marketing audit or tell us about your upcoming website, social media, or reels campaign.
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <SocialIcons.location />
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Studio Location</span>
                    <span className="text-sm text-white font-medium">{AGENCY_LOCATION}</span>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    (whatsappMessage || '').trim() || DEFAULT_WHATSAPP_MESSAGE
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 hover:border-[#25D366]/60 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SocialIcons.whatsapp />
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">WhatsApp</span>
                      <span className="text-sm text-white font-medium tabular-nums">{WHATSAPP_DISPLAY}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 hover:border-[#3B89FF]/60 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SocialIcons.phone />
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Call</span>
                      <span className="text-sm text-white font-medium tabular-nums">{WHATSAPP_DISPLAY}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${AGENCY_EMAIL}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 hover:border-[#3B89FF]/60 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SocialIcons.gmail />
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Email</span>
                      <span className="text-sm text-white font-medium truncate block">{AGENCY_EMAIL}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 hover:border-[#FF9270]/60 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SocialIcons.instagram />
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Instagram</span>
                      <span className="text-sm text-white font-medium">{INSTAGRAM_HANDLE}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#F8FAFC] border border-slate-200/90 p-6 sm:p-10 shadow-[0_20px_50px_rgba(5,14,31,0.06)]">
              <ContactAuditForm mode="audit" />
            </div>
          </div>
        </div>
      </section>

      {/* Website Developer Credit Strip (Home Page Only, Above Footer) */}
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
    </div>
  );
};
