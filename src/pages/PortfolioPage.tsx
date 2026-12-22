import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, PortfolioItem } from '@/src/content/agencyData';
import DepthCarousel, { DepthCarouselItem } from '@/src/components/ui/DepthCarousel';
import { ROUTES } from '@/src/lib/routes';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: Array<'All' | PortfolioItem['category']> = [
  'All',
  'Reels & Video',
  'Performance',
  'Branding',
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<'All' | PortfolioItem['category']>('All');

  const filtered =
    filter === 'All' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  const carouselItems: DepthCarouselItem[] = PORTFOLIO_ITEMS.map((item) => ({
    image: item.image,
    videoSrc: item.video,
    alt: item.title,
    category: item.category,
    title: item.title,
    client: item.client,
    metric: item.metric,
    slug: item.slug,
  }));

  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20">
      <section className="bg-[#050E1F] text-white py-16 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">Our Work</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Client campaigns & case studies.
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl mb-10">
            Explore selected builds across performance marketing, web platforms, reels production, and brand design.
          </p>

          <div className="h-[520px] sm:h-[590px]">
            <DepthCarousel
              items={carouselItems}
              cardWidth={360}
              cardHeight={475}
              depth={175}
              spread={145}
              tilt={10}
              visibleCards={2.4}
              blur={5.5}
              falloff={0.18}
              onItemSelect={(item) => {
                if (item.slug) onNavigate(ROUTES.workDetail(item.slug));
              }}
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#F4F7FC] border border-slate-200 w-fit mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === cat
                    ? 'bg-[#050E1F] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#050E1F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((project) => (
              <article
                key={project.slug}
                className="group rounded-3xl border border-slate-200 overflow-hidden bg-white hover:border-[#146EF5] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#050E1F] overflow-hidden">
                  {project.video ? (
                    <video
                      src={project.video}
                      poster={project.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#146EF5]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.timeframe}</span>
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#050E1F]">{project.title}</h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-bold text-[#050E1F] tabular-nums">{project.metric}</span>
                    <a
                      href={ROUTES.workDetail(project.slug)}
                      onClick={(e) => nav(e, ROUTES.workDetail(project.slug))}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#146EF5] hover:text-[#050E1F] transition-colors whitespace-nowrap"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
