import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '@/src/content/agencyData';
import { ROUTES } from '@/src/lib/routes';

interface CaseStudyDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const CaseStudyDetailPage: React.FC<CaseStudyDetailPageProps> = ({ slug, onNavigate }) => {
  const project = PORTFOLIO_ITEMS.find((p) => p.slug === slug) || PORTFOLIO_ITEMS[0];

  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20">
      <section className="bg-[#050E1F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <a
            href={ROUTES.work}
            onClick={(e) => nav(e, ROUTES.work)}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </a>

          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="text-[#3B89FF] font-semibold">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.timeframe}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            {project.title}
          </h1>
          <p className="mt-4 font-mono text-lg text-[#3B89FF] font-semibold tabular-nums">{project.metric}</p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#050E1F] flex items-center justify-center p-2 sm:p-4">
            {project.video ? (
              <video
                src={project.video}
                poster={project.image}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="w-full max-h-[76vh] object-contain rounded-2xl"
              />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain rounded-2xl"
              />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="font-display text-xl font-bold text-[#050E1F]">The Challenge</h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#050E1F]">Our Solution</h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#F4F7FC] border border-slate-200 p-7 sm:p-9">
            <h2 className="font-display text-xl font-bold text-[#050E1F] mb-4">Measured Outcomes</h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#050E1F] font-medium">
              {project.results.map((res) => (
                <li key={res} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#146EF5]" aria-hidden="true" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <p className="text-sm text-slate-600">Want similar results for your brand?</p>
            <a
              href="/audit"
              onClick={(e) => nav(e, '/audit')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#146EF5] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2575FC] transition-colors"
            >
              <span>Request Free Business Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
