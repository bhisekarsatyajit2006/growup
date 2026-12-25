import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  AGENCY_EMAIL,
  AGENCY_LOCATION,
  DEFAULT_WHATSAPP_MESSAGE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/src/content/agencyData';
import { ContactAuditForm } from '@/src/components/sections/ContactAuditForm';
import { SocialIcons } from '@/src/components/ui/SocialMediaOrbit';

interface AuditContactPageProps {
  mode: 'audit' | 'contact';
  whatsappMessage?: string;
}

export const AuditContactPage: React.FC<AuditContactPageProps> = ({ mode, whatsappMessage }) => {
  const isAudit = mode === 'audit';
  const waText = encodeURIComponent((whatsappMessage || '').trim() || DEFAULT_WHATSAPP_MESSAGE);

  return (
    <div className="pt-20">
      <section className="bg-[#050E1F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">
            {isAudit ? 'Free Business Audit' : 'Contact Us'}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            {isAudit
              ? 'Get a concrete roadmap to fix leaks and scale leads.'
              : 'Let’s discuss your next campaign or digital build.'}
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl">
            {isAudit
              ? 'Share your website or Instagram handle and we will review your funnel speed, creative hooks, and ad opportunities.'
              : 'Reach out directly via the inquiry form or start an instant WhatsApp conversation with our Amravati studio.'}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050E1F]">
                Direct Studio Channels
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Prefer a quick voice or chat discussion? Message us directly on WhatsApp and our strategist will respond promptly.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 rounded-2xl bg-[#F4F7FC] border border-slate-200 p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200/80 shrink-0 shadow-xs">
                    <SocialIcons.location />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase">Studio Location</p>
                    <p className="text-sm font-semibold text-[#050E1F] mt-0.5">{AGENCY_LOCATION}</p>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3.5 rounded-2xl bg-[#F4F7FC] border border-slate-200 p-4 hover:border-[#25D366] transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200/80 shrink-0 shadow-xs">
                      <SocialIcons.whatsapp />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase">WhatsApp</p>
                      <p className="text-sm font-semibold text-[#050E1F] mt-0.5 tabular-nums">{WHATSAPP_DISPLAY}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="flex items-center justify-between gap-3.5 rounded-2xl bg-[#F4F7FC] border border-slate-200 p-4 hover:border-[#146EF5] transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200/80 shrink-0 shadow-xs">
                      <SocialIcons.phone />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase">Call</p>
                      <p className="text-sm font-semibold text-[#050E1F] mt-0.5 tabular-nums">{WHATSAPP_DISPLAY}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${AGENCY_EMAIL}`}
                  className="flex items-center justify-between gap-3.5 rounded-2xl bg-[#F4F7FC] border border-slate-200 p-4 hover:border-[#146EF5] transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200/80 shrink-0 shadow-xs">
                      <SocialIcons.gmail />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase">Email</p>
                      <p className="text-sm font-semibold text-[#050E1F] mt-0.5">{AGENCY_EMAIL}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3.5 rounded-2xl bg-[#F4F7FC] border border-slate-200 p-4 hover:border-[#D6249F] transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200/80 shrink-0 shadow-xs">
                      <SocialIcons.instagram />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase">Instagram</p>
                      <p className="text-sm font-semibold text-[#050E1F] mt-0.5">{INSTAGRAM_HANDLE}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-10">
              <ContactAuditForm mode={mode} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
