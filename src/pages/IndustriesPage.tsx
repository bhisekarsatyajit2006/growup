import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '@/src/content/agencyData';
import TiltedCard, { TiltedCardLayer } from '@/src/components/ui/TiltedCard';

interface IndustriesPageProps {
  onNavigate: (path: string) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onNavigate }) => {
  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20">
      <section className="bg-[#050E1F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">Industries We Serve</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Sector-specific growth playbooks.
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl">
            We tailor creative angles, reel formats, landing pages, and ad targeting to the exact buying cycle of your industry.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.slug}
                className="rounded-3xl bg-[#F4F7FC] border border-slate-200 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
              >
                <div className="sm:col-span-5">
                  <TiltedCard
                    imageSrc={industry.image}
                    altText={industry.title}
                    captionText="Click to flip"
                    containerHeight="260px"
                    containerWidth="100%"
                    imageHeight="260px"
                    imageWidth="100%"
                    rotateAmplitude={10}
                    backContent={
                      <div className="h-full w-full p-5 flex flex-col justify-between bg-[#050E1F] text-white">
                        <p className="font-mono text-xs text-[#3B89FF]">{industry.sector}</p>
                        <p className="font-display text-lg font-bold leading-snug">{industry.outcome}</p>
                      </div>
                    }
                  >
                    <TiltedCardLayer depth={20}>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050E1F]/80 via-transparent to-transparent" />
                    </TiltedCardLayer>
                  </TiltedCard>
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <p className="font-mono text-xs text-[#146EF5]">{industry.sector}</p>
                  <h2 className="font-display text-2xl font-bold text-[#050E1F]">{industry.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{industry.summary}</p>
                  <ul className="space-y-1.5 pt-1 text-xs text-slate-700 font-medium">
                    {industry.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#146EF5]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3">
                    <a
                      href="/audit"
                      onClick={(e) => nav(e, '/audit')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#146EF5] hover:text-[#050E1F] transition-colors"
                    >
                      <span>Request {industry.sector} Audit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
