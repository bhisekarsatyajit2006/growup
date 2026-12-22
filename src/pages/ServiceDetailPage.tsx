import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import { SERVICES, WHATSAPP_NUMBER } from '@/src/content/agencyData';
import { SocialIcons, SocialMediaOrbit } from '@/src/components/ui/SocialMediaOrbit';
import { ROUTES } from '@/src/lib/routes';

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug, onNavigate }) => {
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20 pb-20 md:pb-0">
      <section className="bg-[#050E1F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <a
            href={ROUTES.services}
            onClick={(e) => nav(e, ROUTES.services)}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Services</span>
          </a>

          <p className="font-mono text-xs text-[#3B89FF] uppercase">{service.index}. Service Detail</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl">
            {service.title}
          </h1>
          <p className="mt-4 text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed">{service.tagline}</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            {service.outcomes.map((o) => (
              <div key={o.label} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <p className="text-xs text-slate-400">{o.label}</p>
                <p className="font-display text-xl font-bold text-[#3B89FF] mt-1 tabular-nums">{o.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050E1F]">What We Deliver</h2>
              <p className="text-base text-slate-600 leading-relaxed">{service.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {service.deliverables.map((item, i) => (
                  <div key={item} className="rounded-2xl bg-[#F4F7FC] border border-slate-200 p-4">
                    <span className="font-mono text-xs text-[#146EF5] tabular-nums">0{i + 1}.</span>
                    <p className="mt-1 text-sm font-semibold text-[#050E1F]">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              {service.highlightSocial ? (
                <div className="space-y-4">
                  <SocialMediaOrbit />
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.instagram /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.facebook /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.linkedin /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.youtube /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.x /></span>
                    <span className="p-2 rounded-lg bg-[#F4F7FC] border border-slate-200"><SocialIcons.whatsapp /></span>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl bg-[#050E1F] text-white p-7 sm:p-8 space-y-5">
                  <h3 className="font-display text-2xl font-bold">Start a {service.shortTitle} Sprint</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Get a tailored strategy roadmap and timeline built around your business goals.
                  </p>
                  <div className="space-y-3 pt-2">
                    <a
                      href="/audit"
                      onClick={(e) => nav(e, '/audit')}
                      className="flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-[#146EF5] text-sm font-semibold text-white hover:bg-[#2575FC] transition-colors"
                    >
                      <span>Request Free Audit</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hi Grow-Up Digital! I want to inquire about ${service.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full h-12 rounded-xl border border-white/20 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3-Step Execution Process */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050E1F] mb-8">Execution Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.process.map((p) => (
                <div key={p.step} className="rounded-2xl border border-slate-200 p-6">
                  <span className="font-mono text-sm font-bold text-[#146EF5] tabular-nums">{p.step}.</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#050E1F]">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050E1F] mb-6">Common Questions</h2>
            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q} className="rounded-2xl border border-slate-200 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left font-display font-semibold text-[#050E1F] hover:bg-[#F8FAFC] transition-colors"
                      aria-expanded={open}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#050E1F]/95 backdrop-blur-lg border-t border-white/10 px-4 py-3 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-white truncate">{service.shortTitle}</span>
        <a
          href="/audit"
          onClick={(e) => nav(e, '/audit')}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#146EF5] px-4 py-2 text-xs font-semibold text-white shrink-0"
        >
          <span>Free Audit</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
