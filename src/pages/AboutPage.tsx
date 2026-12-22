import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_TEAM_IMAGE, AGENCY_LOCATION, OFFICE_VIDEO_URL, WHY_CHOOSE_ITEMS } from '@/src/content/agencyData';
import FlipText from '@/src/components/ui/FlipText';
import ScrollReveal from '@/src/components/ui/ScrollReveal';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#050E1F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">About Us</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl leading-[1.06]">
            <FlipText duration={2.8} loop={false}>
              We build digital growth engines for ambitious brands.
            </FlipText>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Headquartered in {AGENCY_LOCATION}, Grow-Up Digital Marketing Agency brings together brand strategists, cinema reel creators, full-stack web engineers, and performance buyers.
          </p>
        </div>
      </section>

      {/* Studio Visual & Vision/Mission */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="overflow-hidden rounded-3xl border border-slate-200 aspect-[16/9] max-h-[520px] bg-[#050E1F]">
            <video
              src={OFFICE_VIDEO_URL}
              poster={ABOUT_TEAM_IMAGE}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-slate-200 pt-12">
            <div>
              <p className="font-mono text-xs text-[#146EF5] uppercase">Our Vision</p>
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

            <div>
              <p className="font-mono text-xs text-[#146EF5] uppercase">Our Mission</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#050E1F]">
                Pair high-retention creative content with rigorous conversion engineering.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Every reel we shoot, every React interface we ship, and every Meta or Google ad we launch is measured against real pipeline outcomes—qualified leads, booked appointments, and profitable ROAS.
              </p>
            </div>
          </div>

          {/* Why Choose Us Grid */}
          <div>
            <h2 className="font-display text-3xl font-bold text-[#050E1F] mb-8">Why Choose Grow-Up Digital</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <article key={item.index} className="rounded-2xl bg-[#F4F7FC] border border-slate-200 p-7">
                  <div className="flex items-center justify-between gap-4 text-xs font-mono text-[#146EF5] mb-3">
                    <span>{item.index}.</span>
                    <span className="text-right text-slate-500">{item.subtitle}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#050E1F]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#050E1F] text-white p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">Work with our team</h2>
              <p className="mt-2 text-sm text-slate-300 max-w-lg">
                Start with a complimentary audit of your website, social channels, and ad accounts.
              </p>
            </div>
            <a
              href="/audit"
              onClick={(e) => nav(e, '/audit')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#146EF5] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#2575FC] transition-colors whitespace-nowrap"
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
