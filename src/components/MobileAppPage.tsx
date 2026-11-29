import React from 'react';
import {
  CheckCircle2,
  Info,
  ScanLine,
  Share,
  Smartphone,
  WifiOff,
  Zap,
} from 'lucide-react';
import type { AppPage } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';
import { PWAInstallButton } from './PWAInstallButton';

interface MobileAppPageProps {
  language: SupportedLanguage;
  onNavigatePage: (page: AppPage) => void;
}

export const MobileAppPage: React.FC<MobileAppPageProps> = ({
  language,
  onNavigatePage,
}) => {
  const copy = REDESIGN_STRINGS[language].mobileAppPage;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Top Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#064E3B] dark:text-emerald-400">
            {copy.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18221D] dark:text-white leading-tight">
            {copy.title}
          </h1>
          <p className="text-base text-[#526058] dark:text-slate-300 leading-relaxed max-w-2xl">
            {copy.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <PWAInstallButton language={language} />
            <button
              type="button"
              onClick={() => onNavigatePage('scanner')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-[#18221D] dark:text-slate-100 inline-flex items-center gap-2 cursor-pointer"
            >
              <ScanLine className="w-4 h-4 text-[#087F5B]" />
              <span>{REDESIGN_STRINGS[language].nav.startScanningCta}</span>
            </button>
          </div>

          <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-500/30 p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#064E3B] dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#064E3B] dark:text-emerald-300">
                {copy.distributionTitle}
              </p>
              <p className="text-xs text-[#18221D] dark:text-slate-300 leading-relaxed">
                {copy.distributionBody}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bv-card rounded-3xl overflow-hidden aspect-[3/4] max-w-md mx-auto">
            <img
              src="/src/assets/images/mobile_app_preview_1795952982444.jpg"
              alt="Food Quality Identifier running as an installed mobile app on a kitchen counter beside fresh strawberries"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Android & iOS Installation Guides */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Android Section */}
        <article className="bv-card rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-emerald-400">
                Android PWA
              </p>
              <h2 className="text-xl font-bold text-[#18221D] dark:text-slate-100 mt-1">
                {copy.androidTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 mt-1">
                {copy.androidSubtitle}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
          </div>

          <ol className="space-y-3.5">
            {copy.androidSteps.map((step) => (
              <li
                key={step.title}
                className="rounded-xl bg-[#F7F8F5] dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1"
              >
                <p className="text-sm font-bold text-[#18221D] dark:text-slate-100">{step.title}</p>
                <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="pt-1">
            <PWAInstallButton language={language} />
          </div>
        </article>

        {/* iOS Section */}
        <article className="bv-card rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-emerald-400">
                iOS Safari PWA
              </p>
              <h2 className="text-xl font-bold text-[#18221D] dark:text-slate-100 mt-1">
                {copy.iosTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 mt-1">
                {copy.iosSubtitle}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 flex items-center justify-center shrink-0">
              <Share className="w-5 h-5" />
            </div>
          </div>

          <ol className="space-y-3.5">
            {copy.iosSteps.map((step) => (
              <li
                key={step.title}
                className="rounded-xl bg-[#F7F8F5] dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1"
              >
                <p className="text-sm font-bold text-[#18221D] dark:text-slate-100">{step.title}</p>
                <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </article>
      </div>

      {/* Mobile Benefits */}
      <div className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#18221D] dark:text-white">
          {copy.benefitsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {copy.benefits.map((b, idx) => {
            const Icon = idx === 0 ? ScanLine : idx === 1 ? WifiOff : Zap;
            return (
              <div key={b.title} className="bv-card rounded-2xl p-5 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#064E3B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#18221D] dark:text-slate-100">
                  {b.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
                  {b.body}
                </p>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-2 text-xs text-[#526058] dark:text-slate-400">
          <CheckCircle2 className="w-4 h-4 text-[#087F5B] shrink-0" />
          <span>{REDESIGN_STRINGS[language].mobilePromo.honestNote}</span>
        </div>
      </div>
    </div>
  );
};
