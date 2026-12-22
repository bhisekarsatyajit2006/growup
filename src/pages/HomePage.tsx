import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  ABOUT_TEAM_IMAGE,
  OFFICE_VIDEO_URL,
  AGENCY_EMAIL,
  AGENCY_LOCATION,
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
import ParticleRays from '@/src/components/ui/ParticleRays';
import { ReviewMarqueeSection } from '@/src/components/sections/ReviewMarqueeSection';
import { ContactAuditForm } from '@/src/components/sections/ContactAuditForm';
import { ViewportVideo } from '@/src/components/ui/ViewportVideo';
import { ROUTES } from '@/src/lib/routes';

interface HomePageProps {
  onNavigate: (path: string) => void;
  reviews: ClientReview[];
  onAddReview: (
    review: Omit<ClientReview, 'id' | 'createdAt'> & Partial<Pick<ClientReview, 'id' | 'createdAt'>>
  ) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, reviews, onAddReview }) => {
  const [selectedPortfolioCard, setSelectedPortfolioCard] = useState<CylinderCarouselImage | null>(null);
  const [isClosingPortfolioCard, setIsClosingPortfolioCard] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );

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
      {/* 1. HERO SECTION (Video Backdrop + Stacked Editorial Type + MorphText) */}
      <section className="relative min-h-[540px] sm:min-h-[680px] lg:min-h-[100svh] flex flex-col justify-center overflow-hidden bg-[#050E1F] text-white pt-24 pb-14 sm:pt-28 sm:pb-16">
        {/* Background Video Slot or Animated Studio Backdrop */}
        <div className="absolute inset-0 z-0 overflow-hidden flex items-center justify-center">
          {HERO_VIDEO_URL ? (
            <ViewportVideo
              src={isMobileViewport ? MOBILE_HERO_VIDEO_URL : HERO_VIDEO_URL}
              poster={HERO_POSTER_IMAGE}
              eager
              rootMargin="0px"
              className="h-full w-full object-cover opacity-75 md:opacity-60"
            />
          ) : (
            <img
              src={HERO_POSTER_IMAGE}
              alt="Grow-Up Digital Marketing Agency Creative Studio"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-45 animate-hero-pan"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050E1F]/80 via-[#050E1F]/55 to-[#050E1F]" />
          <div
            className="absolute inset-0 opacity-35"
            style={{
              background:
                'radial-gradient(circle at 50% 32%, rgba(20, 110, 245, 0.28) 0%, rgba(5, 14, 31, 0) 62%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1240px] w-full px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-slate-300 mb-5">
            Grow-Up Digital · Strategy · Reels · Performance
          </p>

          <h1
            className="font-display font-extrabold tracking-tight text-white max-w-5xl leading-[1.06]"
            style={{ fontSize: 'clamp(2.1rem, 4.9vw, 4.35rem)', textWrap: 'balance' }}
          >
            Digital Marketing Services in Amravati That Drive{' '}
            <span className="text-[#3B89FF]">Real Business Results</span>
          </h1>

          <div className="mt-4 sm:mt-5">
            <MorphText
              words={['STRATEGY', 'REELS', 'WEBSITES', 'PERFORMANCE']}
              interval={2400}
              fontSize="clamp(1.65rem, 3.8vw, 3rem)"
              textClassName="text-white/90"
            />
          </div>

          <p className="mt-5 max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
            We partner with ambitious businesses to craft high-converting websites, scroll-stopping reels, and ROI-driven ad campaigns.
          </p>

          {/* Primary & Secondary CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/audit"
              onClick={(e) => nav(e, '/audit')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-[#146EF5] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(20,110,245,0.4)] hover:bg-[#2575FC] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
            >
              <span>Get Free Business Audit</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={ROUTES.work}
              onClick={(e) => nav(e, ROUTES.work)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/35 transition-all duration-200 whitespace-nowrap"
            >
              <span>View Our Work</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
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

      {/* FOUNDER SPOTLIGHT (Large Dark Section with ParticleRays Above & Behind Founder Photo) */}
      <section
        className="relative min-h-[680px] sm:min-h-[820px] lg:min-h-[940px] flex flex-col justify-end overflow-hidden bg-[#050E1F] text-white pt-12 sm:pt-16 lg:pt-32 pb-12 lg:pb-0 border-b border-white/10"
        aria-label="Founder Spotlight"
      >
        {/* ParticleRays Interactive WebGL2 Backdrop */}
        <div className="absolute inset-0 z-0">
          <ParticleRays
            color="#5501e5"
            particleColor="#ff9270"
            angle={0}
            spread={1}
            particleCount={16500}
            sparkle={1}
            rippleStrength={1}
            intro
            intensity={1}
            length={1}
            originX={0.5}
            rayCount={12}
            particleSize={1}
            speed={1}
            hoverRadius={0.16}
            rippleSpeed={1}
            introDuration={1.6}
            lightMode={false}
          />
        </div>

        {/* Mobile: Photo -> Name -> Vision | Desktop: Vision (Left) -> Photo (Center) -> Name (Right) */}
        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          {/* Left Side (Desktop) / 3rd (Mobile): Founder's Vision */}
          <div className="order-3 lg:order-none lg:absolute lg:left-4 xl:left-6 lg:top-[48%] lg:-translate-y-1/2 lg:w-[30%] xl:w-[31%] mt-6 mb-0 lg:my-0 text-center lg:text-left flex flex-col items-center lg:items-start z-20">
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#5EA2FF] mb-3">
              Founder’s Vision
            </span>
            <blockquote
              className="italic font-semibold text-white/95 leading-[1.22] drop-shadow-[0_10px_28px_rgba(0,0,0,0.6)] lg:border-l-2 lg:border-[#FF9270]/70 lg:pl-5"
              style={{
                fontFamily: 'var(--font-serif-aesthetic)',
                fontSize: 'clamp(1.55rem, 2.3vw, 2.35rem)',
              }}
            >
              “{FOUNDER_INFO.quote}”
            </blockquote>
          </div>

          {/* Right Side (Desktop) / 2nd (Mobile): Rn Naik · Founder & CEO · Location */}
          <div className="order-2 lg:order-none lg:absolute lg:right-3 xl:right-5 lg:top-[48%] lg:-translate-y-1/2 lg:w-[31%] xl:w-[32%] lg:pl-6 mt-6 mb-0 lg:my-0 text-center lg:text-left flex flex-col items-center lg:items-start z-20">
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#5EA2FF] mb-2">
              Leadership
            </span>
            <h2
              className="font-semibold tracking-tight text-white leading-[0.94] drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
              style={{
                fontFamily: 'var(--font-serif-aesthetic)',
                fontSize: 'clamp(3.6rem, 5.8vw, 6.25rem)',
              }}
            >
              <span className="block">{FOUNDER_INFO.name}</span>
              <span
                className="mt-2 block italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#FF9270] via-[#FFD1B8] to-[#7AAEFF]"
                style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.75rem)' }}
              >
                {FOUNDER_INFO.title}
              </span>
            </h2>
            <p
              className="mt-4 text-slate-200/95 leading-snug tracking-wide"
              style={{
                fontFamily: 'var(--font-serif-aesthetic)',
                fontSize: 'clamp(1.2rem, 1.65vw, 1.65rem)',
              }}
            >
              <span className="block font-semibold">{FOUNDER_INFO.role}</span>
              <span className="block italic text-[#FFD1B8]/90">{FOUNDER_INFO.location}</span>
            </p>
          </div>

          {/* Center (Desktop) / 1st (Mobile): Founder Photo */}
          <img
            src={FOUNDER_INFO.image}
            alt={`${FOUNDER_INFO.name} — ${FOUNDER_INFO.title}`}
            referrerPolicy="no-referrer"
            className="order-1 lg:order-none h-[520px] sm:h-[660px] lg:h-[820px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_28px_60px_rgba(0,0,0,0.75)] select-none"
            draggable={false}
          />
        </div>

        {/* Subtle Bottom Edge Blend */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#050E1F] to-transparent" />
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
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#050E1F] aspect-[16/10] shadow-lg">
                <ViewportVideo
                  src={OFFICE_VIDEO_URL}
                  poster={ABOUT_TEAM_IMAGE}
                  className="h-full w-full object-cover"
                />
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
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <ScrollStackItem
                  key={item.index}
                  itemClassName={
                    idx % 2 === 0
                      ? 'bg-[#050E1F] text-white border border-white/10 p-7 sm:p-10 shadow-xl'
                      : 'bg-[#F4F7FC] text-[#050E1F] border border-slate-200 p-7 sm:p-10 shadow-lg'
                  }
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-semibold text-[#146EF5] tabular-nums">
                          {item.index}.
                        </span>
                        <h4 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                          {item.title}
                        </h4>
                      </div>
                      <p className={idx % 2 === 0 ? 'text-sm font-medium text-[#3B89FF]' : 'text-sm font-medium text-[#146EF5]'}>
                        {item.subtitle}
                      </p>
                      <p className={idx % 2 === 0 ? 'text-sm sm:text-base text-slate-300 leading-relaxed pt-1' : 'text-sm sm:text-base text-slate-600 leading-relaxed pt-1'}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollStackItem>
              ))}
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
            {SERVICES.map((service) => {
              if (service.highlightSocial) {
                return (
                  <article
                    key={service.slug}
                    className="md:col-span-2 lg:col-span-2 rounded-3xl bg-[#050E1F] text-white border border-white/10 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center hover:border-[#146EF5]/60 transition-colors"
                  >
                    <div className="md:col-span-6 space-y-4">
                      <p className="font-mono text-xs text-[#3B89FF] tabular-nums">{service.index}. Service Spotlight</p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{service.summary}</p>
                      <div className="flex items-center gap-3 pt-1" aria-label="Supported Social Platforms">
                        <span className="p-2 rounded-lg bg-white"><SocialIcons.instagram /></span>
                        <span className="p-2 rounded-lg bg-white"><SocialIcons.facebook /></span>
                        <span className="p-2 rounded-lg bg-white"><SocialIcons.linkedin /></span>
                        <span className="p-2 rounded-lg bg-white"><SocialIcons.youtube /></span>
                        <span className="p-2 rounded-lg bg-white"><SocialIcons.x /></span>
                      </div>
                      <div className="pt-2">
                        <a
                          href={ROUTES.serviceDetail(service.slug)}
                          onClick={(e) => nav(e, ROUTES.serviceDetail(service.slug))}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B89FF] hover:text-white transition-colors"
                        >
                          <span>View service details</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                    <div className="md:col-span-6">
                      <SocialMediaOrbit />
                    </div>
                  </article>
                );
              }

              return (
                <ServiceBookCard
                  key={service.slug}
                  service={service}
                  onNavigate={nav}
                />
              );
            })}
          </div>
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
            <p className="font-mono text-xs font-medium tracking-wide text-[#3B89FF] uppercase mb-3">
              05. Selected Portfolio
            </p>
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

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#050E1F]">
                {selectedPortfolioCard.videoSrc ? (
                  <video
                    src={selectedPortfolioCard.videoSrc}
                    poster={selectedPortfolioCard.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={selectedPortfolioCard.src}
                    alt={selectedPortfolioCard.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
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

      {/* 7. BLOG / INSIGHTS TEASER */}
      <section className="py-14 bg-white border-b border-slate-200/70">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-medium tracking-wide text-[#146EF5] uppercase">
              Blog & Insights
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#050E1F]">
              Playbooks & growth notes from our studio.
            </h2>
          </div>
          <a
            href={ROUTES.blog}
            onClick={(e) => nav(e, ROUTES.blog)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-[#050E1F] hover:border-[#146EF5] hover:text-[#146EF5] transition-colors whitespace-nowrap"
          >
            <span>Open Insights Page</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 8. TESTIMONIALS MARQUEE + ADD YOUR REVIEW */}
      <ReviewMarqueeSection reviews={reviews} onAddReview={onAddReview} />

      {/* 9. FREE BUSINESS AUDIT & CONTACT US */}
      <section id="contact" className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs font-medium tracking-wide text-[#146EF5] uppercase">
                08. Contact & Free Audit
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050E1F]">
                Ready to scale your brand?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Request a tailored digital marketing audit or tell us about your upcoming website, social media, or reels campaign.
              </p>

              <div className="pt-4 space-y-3 text-sm text-slate-700 border-t border-slate-200">
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase block">Location</span>
                  <span>{AGENCY_LOCATION}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase block">WhatsApp & Phone</span>
                  <span className="tabular-nums font-medium">{WHATSAPP_DISPLAY}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase block">Email</span>
                  <a href={`mailto:${AGENCY_EMAIL}`} className="hover:text-[#146EF5] transition-colors">
                    {AGENCY_EMAIL}
                  </a>
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase block">Instagram</span>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-[#146EF5] transition-colors"
                  >
                    <span>{INSTAGRAM_HANDLE}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-9">
              <ContactAuditForm mode="audit" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
