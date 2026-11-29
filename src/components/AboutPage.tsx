import React from 'react';
import { ArrowRight, Cpu, Eye, ShieldAlert, ShieldCheck, Target } from 'lucide-react';
import type { AppPage } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';

interface AboutPageProps {
  language: SupportedLanguage;
  onNavigatePage: (page: AppPage) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  language,
  onNavigatePage,
}) => {
  const copy = REDESIGN_STRINGS[language].aboutPage;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#064E3B] dark:text-emerald-400">
            {copy.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18221D] dark:text-white leading-tight">
            {copy.title}
          </h1>
          <p className="text-base text-[#526058] dark:text-slate-300 leading-relaxed">
            {copy.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigatePage('scanner')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#04392B] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{REDESIGN_STRINGS[language].nav.startScanningCta}</span>
              <ArrowRight className="w-4 h-4 text-[#BEF264]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#18221D] dark:text-slate-100 cursor-pointer"
            >
              {REDESIGN_STRINGS[language].nav.contact}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bv-card rounded-3xl overflow-hidden aspect-[4/3]">
            <img
              src="/src/assets/images/about_food_science_1795952985592.jpg"
              alt="Food quality specialists inspecting fresh produce in a bright kitchen laboratory"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Mission, Vision, Technology */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="bv-card rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-[#18221D] dark:text-slate-100">
            {copy.missionTitle}
          </h2>
          <p className="text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
            {copy.missionBody}
          </p>
        </article>

        <article className="bv-card rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 flex items-center justify-center">
            <Eye className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-[#18221D] dark:text-slate-100">
            {copy.visionTitle}
          </h2>
          <p className="text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
            {copy.visionBody}
          </p>
        </article>

        <article className="bv-card rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-[#18221D] dark:text-slate-100">
            {copy.techTitle}
          </h2>
          <p className="text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
            {copy.techBody}
          </p>
        </article>
      </div>

      {/* Responsible AI & Honesty Principles */}
      <div className="space-y-5">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#064E3B] dark:text-emerald-400" />
          <h2 className="text-2xl font-extrabold text-[#18221D] dark:text-white">
            {copy.principlesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {copy.principles.map((p) => (
            <div key={p.title} className="bv-card rounded-2xl p-5 sm:p-6 space-y-2">
              <h3 className="text-base font-bold text-[#18221D] dark:text-slate-100">{p.title}</h3>
              <p className="text-sm text-[#526058] dark:text-slate-300 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-amber-50/85 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-500/35 p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#602A00] dark:text-amber-200 leading-relaxed">
            {REDESIGN_STRINGS[language].homeAiTechnology.honestyBanner}
          </p>
        </div>
      </div>
    </div>
  );
};
