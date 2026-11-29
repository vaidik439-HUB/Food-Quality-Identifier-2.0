import React from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Cpu,
  Lock,
  ScanLine,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import type { AppPage } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';

interface HowItWorksPageProps {
  language: SupportedLanguage;
  onNavigatePage: (page: AppPage) => void;
}

const STEP_ICONS = [Camera, Lock, Cpu, CheckCircle2, Sparkles];

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({
  language,
  onNavigatePage,
}) => {
  const copy = REDESIGN_STRINGS[language].howItWorksPage;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#064E3B] dark:text-emerald-400">
            {copy.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18221D] dark:text-white leading-tight">
            {copy.title}
          </h1>
          <p className="text-base text-[#526058] dark:text-slate-300 leading-relaxed max-w-xl">
            {copy.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigatePage('scanner')}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#04392B] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ScanLine className="w-4 h-4 text-[#BEF264]" />
              <span>{copy.ctaPrimary}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('features')}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-[#18221D] dark:text-slate-100 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{copy.ctaSecondary}</span>
              <ArrowRight className="w-4 h-4 text-[#087F5B]" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bv-card rounded-3xl overflow-hidden aspect-[4/3]">
            <img
              src="/src/assets/images/how_it_works_lab_1795952983847.jpg"
              alt="Fresh produce samples arranged for optical inspection alongside digital food thermometer"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* 5-Step Flow Grid */}
      <div className="space-y-4">
        {copy.steps.map((item, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          return (
            <article
              key={item.step}
              className="bv-card rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <div className="md:col-span-2 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-[#BEF264] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-2xl font-extrabold tabular-nums text-[#064E3B] dark:text-emerald-400">
                  {item.step}
                </span>
              </div>

              <div className="md:col-span-6 space-y-1.5">
                <h2 className="text-lg font-bold text-[#18221D] dark:text-slate-100">
                  {item.title}
                </h2>
                <p className="text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
                  {item.detail}
                </p>
              </div>

              <div className="md:col-span-4 rounded-xl bg-[#F7F8F5] dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 p-3.5 text-xs text-[#526058] dark:text-slate-300 leading-relaxed">
                {item.note}
              </div>
            </article>
          );
        })}
      </div>

      {/* Responsible Screening Note */}
      <div className="rounded-2xl bg-amber-50/85 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-500/35 p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#602A00] dark:text-amber-200 leading-relaxed">
          {REDESIGN_STRINGS[language].homeAiTechnology.honestyBanner}
        </div>
      </div>
    </div>
  );
};
