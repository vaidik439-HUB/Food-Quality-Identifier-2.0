import React, { useState } from 'react';
import {
  Archive,
  ArrowRight,
  Bell,
  Camera,
  Check,
  ChevronDown,
  Cpu,
  LayoutDashboard,
  Lock,
  ScanLine,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { User } from 'firebase/auth';
import type { AppPage, PantryItem } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { LANDING_STRINGS } from '../i18n/landingStrings';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';
import {
  EASE_OUT_EXPO,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
  VIEWPORT_REVEAL,
} from '../utils/motionPresets';
import { AnimatedNumber } from './AnimatedNumber';
import { SpotlightCard, TextRoll } from './MotionPrimitives';
import { PWAInstallButton } from './PWAInstallButton';

interface LandingSectionsProps {
  language: SupportedLanguage;
  pantryItems: PantryItem[];
  user?: User | null;
  onNavigatePage: (page: AppPage, options?: { scannerMode?: 'photo' | 'barcode' }) => void;
}

const HIGHLIGHT_ICONS = [Camera, Archive, Bell, Lock];

export const LandingSections: React.FC<LandingSectionsProps> = ({
  language,
  pantryItems,
  onNavigatePage,
}) => {
  const copy = LANDING_STRINGS[language];
  const r = REDESIGN_STRINGS[language];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [expandedCatIdx, setExpandedCatIdx] = useState<number>(0);

  const activeItems = pantryItems.filter((item) => item.status === 'active');
  const trackedCount = activeItems.length;
  const datedCount = activeItems.filter((item) => Boolean(item.expiryDate)).length;
  const resolvedCount = pantryItems.filter((item) => item.status !== 'active').length;

  return (
    <div className="space-y-16 sm:space-y-24 pb-12 sm:pb-16">
      {/* 1. Key Highlights Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_REVEAL}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {r.homeHighlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <motion.div key={item.title} variants={STAGGER_ITEM}>
                <SpotlightCard className="bv-card rounded-2xl p-6 h-full transition-shadow hover:shadow-[0_18px_38px_-14px_rgba(6,78,59,0.16)]">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 dark:bg-[#10B981]/15 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#064E3B] dark:text-[#BEF264]" />
                    </div>
                    <h2 className="text-base font-bold text-[#18221D] dark:text-white">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 2. How It Works Editorial Intro */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-[24px] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm aspect-[4/3]">
              <img
                src="/src/assets/images/how_it_works_lab_1795952983847.jpg"
                alt="Produce samples and inspection preparation in a bright kitchen food lab"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#087F5B] dark:text-[#10B981]">
                {copy.howItWorks.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18221D] dark:text-white mt-2">
                {copy.howItWorks.title}
              </h2>
              <p className="text-sm sm:text-base text-[#526058] dark:text-slate-300 mt-2">
                {copy.howItWorks.subtitle}
              </p>
            </div>

            <div className="space-y-3">
              {copy.howItWorks.steps.map((step) => (
                <div
                  key={step.number}
                  className="bv-card rounded-2xl p-4 sm:p-5 flex items-start gap-4"
                >
                  <span className="font-mono text-sm font-bold text-[#064E3B] dark:text-[#BEF264] tabular-nums pt-0.5">
                    {step.number}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#18221D] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigatePage('how-it-works')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#087F5B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{r.nav.howItWorks}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('scanner', { scannerMode: 'photo' })}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-100 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ScanLine className="w-4 h-4 text-[#087F5B] dark:text-[#10B981]" />
                <span>{r.nav.startScanningCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Smart Food Inventory & Expiry Tracking Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bv-card rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-6 flex flex-col justify-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#087F5B] dark:text-[#10B981]">
                {r.homeInventoryPreview.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18221D] dark:text-white mt-2">
                {r.homeInventoryPreview.title}
              </h2>
              <p className="text-sm sm:text-base text-[#526058] dark:text-slate-300 mt-2 leading-relaxed">
                {r.homeInventoryPreview.subtitle}
              </p>
            </div>

            <ul className="space-y-2.5">
              {r.homeInventoryPreview.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#18221D] dark:text-slate-200"
                >
                  <Check className="w-4 h-4 text-[#087F5B] dark:text-[#10B981] shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-[11px] text-[#526058] dark:text-slate-400">
                  {r.homeInventoryPreview.statsActive}
                </p>
                <p className="font-mono text-xl font-bold tabular-nums text-[#064E3B] dark:text-[#BEF264] mt-0.5">
                  <AnimatedNumber value={trackedCount} />
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#526058] dark:text-slate-400">
                  {r.homeInventoryPreview.statsTracked}
                </p>
                <p className="font-mono text-xl font-bold tabular-nums text-[#18221D] dark:text-white mt-0.5">
                  <AnimatedNumber value={datedCount} />
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#526058] dark:text-slate-400">
                  {r.homeInventoryPreview.statsOutcomes}
                </p>
                <p className="font-mono text-xl font-bold tabular-nums text-[#087F5B] dark:text-[#10B981] mt-0.5">
                  <AnimatedNumber value={resolvedCount} />
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePage('inventory')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#087F5B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Archive className="w-4 h-4" />
                <span>{r.homeInventoryPreview.openInventoryBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('dashboard')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[#18221D] dark:text-slate-100 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4 text-[#087F5B] dark:text-[#10B981]" />
                <span>{r.homeInventoryPreview.openDashboardBtn}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[280px] bg-slate-100 dark:bg-[#0B1411]">
            <img
              src="/src/assets/images/food_storage_pantry_1795952984852.jpg"
              alt="Organized refrigerator and pantry containers designed to reduce kitchen spoilage"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. AI Technology & Honest Visual Screening Boundaries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
          className="rounded-[28px] bg-[#0B1411] border border-emerald-950/80 text-white p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-24px_rgba(6,78,59,0.5)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#BEF264]">
                {r.homeAiTechnology.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {r.homeAiTechnology.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {r.homeAiTechnology.subtitle}
              </p>

              <div className="rounded-2xl bg-[#064E3B]/45 border border-[#10B981]/30 p-5 space-y-2">
                <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                  {r.homeAiTechnology.honestyBanner}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage('features')}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#BEF264] hover:bg-[#d4f887] text-[#0B1411] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{r.homeHero.secondaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about')}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{r.nav.about}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <SpotlightCard
                spotlightColor="rgba(190, 242, 100, 0.14)"
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-6 space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-5 h-5 text-[#BEF264]" />
                  <h3 className="text-base font-bold text-white">{r.homeAiTechnology.cloudTitle}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {r.homeAiTechnology.cloudDesc}
                </p>
              </SpotlightCard>

              <SpotlightCard
                spotlightColor="rgba(16, 185, 129, 0.14)"
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-6 space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#10B981]" />
                  <h3 className="text-base font-bold text-white">{r.homeAiTechnology.fallbackTitle}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {r.homeAiTechnology.fallbackDesc}
                </p>
              </SpotlightCard>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. Mobile App Website Experience (PWA Android & iOS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bv-card rounded-[28px] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#087F5B] dark:text-[#10B981]">
                {r.mobilePromo.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18221D] dark:text-white mt-2">
                {r.mobilePromo.title}
              </h2>
              <p className="text-sm sm:text-base text-[#526058] dark:text-slate-300 mt-2 leading-relaxed">
                {r.mobilePromo.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#0B1411] border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5">
                <p className="text-sm font-bold text-[#18221D] dark:text-white inline-flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#087F5B] dark:text-[#10B981]" />
                  <span>{r.mobilePromo.androidLabel}</span>
                </p>
                <p className="text-xs text-[#526058] dark:text-slate-300 leading-relaxed">
                  {r.mobilePromo.androidSummary}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#0B1411] border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5">
                <p className="text-sm font-bold text-[#18221D] dark:text-white inline-flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#087F5B] dark:text-[#10B981]" />
                  <span>{r.mobilePromo.iosLabel}</span>
                </p>
                <p className="text-xs text-[#526058] dark:text-slate-300 leading-relaxed">
                  {r.mobilePromo.iosSummary}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#526058] dark:text-slate-400">
              {r.mobilePromo.honestNote}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <PWAInstallButton language={language} />
              <button
                type="button"
                onClick={() => onNavigatePage('mobile-app')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-100 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{r.mobilePromo.ctaGuide}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg max-w-sm w-full aspect-[3/4]">
              <img
                src="/src/assets/images/mobile_app_preview_1795952982444.jpg"
                alt="Food Quality Identifier Progressive Web App running on a smartphone beside fresh strawberries"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Supported Food Categories Interactive Showcase */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#087F5B] dark:text-[#10B981]">
            {copy.categories.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18221D] dark:text-white mt-2">
            {copy.categories.title}
          </h2>
          <p className="text-sm sm:text-base text-[#526058] dark:text-slate-300 mt-2">
            {copy.categories.subtitle}
          </p>
        </div>

        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_REVEAL}
          className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-5"
        >
          {copy.categories.items.map((cat) => (
            <motion.button
              key={cat.id}
              variants={STAGGER_ITEM}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              type="button"
              onClick={() => onNavigatePage('scanner', { scannerMode: cat.mode })}
              className="group bv-card rounded-2xl overflow-hidden text-left flex flex-col justify-between transition-shadow duration-200 cursor-pointer"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="text-base font-bold text-[#18221D] dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#526058] dark:text-slate-300 leading-relaxed">
                    {cat.examples}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] dark:text-[#BEF264]">
                  <span>{copy.categories.scanBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="hidden lg:flex gap-3 h-[370px]"
        >
          {copy.categories.items.map((cat, idx) => {
            const isExpanded = expandedCatIdx === idx;
            return (
              <motion.button
                key={cat.id}
                type="button"
                layout
                transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                onMouseEnter={() => setExpandedCatIdx(idx)}
                onFocus={() => setExpandedCatIdx(idx)}
                onClick={() => onNavigatePage('scanner', { scannerMode: cat.mode })}
                className={`group relative overflow-hidden rounded-2xl border text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                  isExpanded
                    ? 'flex-[2.2] border-[#087F5B]/45 dark:border-[#10B981]/45 shadow-[0_22px_48px_-18px_rgba(6,78,59,0.34)]'
                    : 'flex-1 border-slate-200/80 dark:border-slate-700/70 shadow-sm'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${
                    isExpanded ? 'scale-[1.04]' : 'scale-100 brightness-[0.82]'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1411]/95 via-[#0B1411]/45 to-transparent"
                />
                <div className="relative z-10 h-full p-6 flex flex-col justify-end text-white">
                  <h3 className="text-lg font-bold leading-snug text-white">
                    {cat.title}
                  </h3>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isExpanded ? 'max-h-32 opacity-100 mt-2' : 'max-h-0 opacity-0 mt-0'
                    }`}
                  >
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md">
                      {cat.examples}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#BEF264]">
                      <TextRoll accentClassName="text-white">{copy.categories.scanBtn}</TextRoll>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </section>

      {/* 7. FAQ Accordion & Bottom CTA Banner */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 scroll-mt-24 space-y-12">
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#087F5B] dark:text-[#10B981]">
              {copy.faq.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18221D] dark:text-white mt-2">
              {copy.faq.title}
            </h2>
            <p className="text-sm sm:text-base text-[#526058] dark:text-slate-300 mt-2">
              {copy.faq.subtitle}
            </p>
          </div>

          <div className="space-y-3">
            {copy.faq.items.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="bv-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[48px] px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#064E3B]"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#18221D] dark:text-white">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="shrink-0 inline-flex"
                    >
                      <ChevronDown className="w-4 h-4 text-[#087F5B] dark:text-[#10B981]" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden border-t border-slate-100 dark:border-slate-800/80"
                      >
                        <div className="px-5 pb-4 pt-3 text-xs sm:text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
                          <p>{item.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Bottom CTA Card */}
        <div className="rounded-[24px] bg-[#064E3B] text-white p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-lg">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              {r.homeHero.headline}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
              {r.homeHero.sampleCardSub}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigatePage('scanner', { scannerMode: 'photo' })}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#BEF264] hover:bg-[#d4f887] text-[#0B1411] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <ScanLine className="w-4 h-4" />
              <span>{r.nav.startScanningCta}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{r.nav.contact}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
