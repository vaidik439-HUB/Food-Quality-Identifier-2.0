import React from 'react';
import {
  Archive,
  ArrowRight,
  BarChart3,
  Bell,
  BookOpenCheck,
  Camera,
  Check,
  ClipboardCheck,
  Cpu,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import type { AppPage } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';

interface FeaturesPageProps {
  language: SupportedLanguage;
  onNavigatePage: (page: AppPage) => void;
}

const SECTION_ICONS = [
  Camera,
  ShieldCheck,
  Cpu,
  Archive,
  Bell,
  BookOpenCheck,
  BarChart3,
];

export const FeaturesPage: React.FC<FeaturesPageProps> = ({
  language,
  onNavigatePage,
}) => {
  const copy = REDESIGN_STRINGS[language].featuresPage;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#064E3B] dark:text-emerald-400">
          {copy.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18221D] dark:text-white leading-tight">
          {copy.title}
        </h1>
        <p className="text-base text-[#526058] dark:text-slate-300 leading-relaxed">
          {copy.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {copy.sections.map((section, idx) => {
          const Icon = SECTION_ICONS[idx % SECTION_ICONS.length];
          return (
            <article
              key={section.id}
              className="bv-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#087F5B] dark:text-emerald-400">
                    {section.category}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#18221D] dark:text-slate-100">
                    {section.title}
                  </h2>
                  <p className="text-sm text-[#526058] dark:text-slate-300 leading-relaxed mt-1.5">
                    {section.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#18221D] dark:text-slate-200"
                    >
                      <Check className="w-4 h-4 text-[#087F5B] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigatePage(section.targetPage)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#04392B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{section.actionLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#BEF264]" />
                </button>
              </div>
            </article>
          );
        })}

        {/* Dedicated Rescue Recipes & Team/AI Assistant + Business QC Card */}
        <article className="bv-card rounded-2xl p-6 flex flex-col justify-between gap-5 bg-[#064E3B] text-white border-[#064E3B]">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold text-[#BEF264]">
                08 · Rescue Cooking & Commercial QC
              </span>
              <div className="w-10 h-10 rounded-xl bg-white/10 text-[#BEF264] flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                Waste Reduction, AI Helper & Batch QC
              </h2>
              <p className="text-sm text-emerald-100/90 leading-relaxed mt-1.5">
                Turn aging produce into Rescue Recipes, ask cooking or food safety questions with
                voice support, or log incoming kitchen supplier batches with CSV & PDF export.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigatePage('insights')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#BEF264] hover:bg-[#a9e348] text-[#064E3B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Waste & Recipes</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('assistant')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>AI Assistant</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('business')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Batch QC</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
