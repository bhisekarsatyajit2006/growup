import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/src/content/agencyData';
import { SocialIcons, SocialMediaOrbit } from '@/src/components/ui/SocialMediaOrbit';
import { ROUTES } from '@/src/lib/routes';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20">
      <section className="bg-[#050E1F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">Our Services</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Everything required to capture attention and convert demand.
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl">
            Select any capability below to explore deliverables, process steps, and expected outcomes.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F4F7FC]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#146EF5] transition-colors"
            >
              <div className={service.highlightSocial ? 'lg:col-span-6 space-y-4' : 'lg:col-span-8 space-y-4'}>
                <div className="flex items-center gap-3 text-xs font-mono text-[#146EF5]">
                  <span>{service.index}.</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-500">{service.outcomes[0]?.value}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050E1F]">{service.title}</h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{service.description}</p>

                {service.highlightSocial && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.instagram /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.facebook /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.linkedin /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.youtube /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.x /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.whatsapp /></span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {service.deliverables.map((item) => (
                    <div key={item} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#146EF5]" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={service.highlightSocial ? 'lg:col-span-6' : 'lg:col-span-4 flex lg:justify-end'}>
                {service.highlightSocial ? (
                  <div className="space-y-4">
                    <SocialMediaOrbit />
                    <a
                      href={ROUTES.serviceDetail(service.slug)}
                      onClick={(e) => nav(e, ROUTES.serviceDetail(service.slug))}
                      className="inline-flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-[#146EF5] text-sm font-semibold text-white hover:bg-[#2575FC] transition-colors"
                    >
                      <span>View {service.shortTitle} Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                ) : (
                  <a
                    href={ROUTES.serviceDetail(service.slug)}
                    onClick={(e) => nav(e, ROUTES.serviceDetail(service.slug))}
                    className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#050E1F] text-sm font-semibold text-white hover:bg-[#146EF5] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
