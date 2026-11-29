import React, { useRef } from 'react';
import { ArrowRight, ScanLine, ShieldCheck, Sparkles } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import type { PantryItem } from '../types/bioveritas';
import {
  localizeItemForView,
  type SupportedLanguage,
} from '../i18n/translations';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from '../utils/motionPresets';
import { AnimatedNumber } from './AnimatedNumber';
import {
  BlurTextReveal,
  MovingBorderButton,
  MovingBorderFrame,
  TextRoll,
} from './MotionPrimitives';

interface HeroSectionProps {
  language: SupportedLanguage;
  activeItem: PantryItem;
  onAnalyzeClick: () => void;
  onExploreFeaturesClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  activeItem,
  onAnalyzeClick,
  onExploreFeaturesClick,
}) => {
  const copy = REDESIGN_STRINGS[language].homeHero;
  const shouldReduceMotion = useReducedMotion();
  const localizedActive = localizeItemForView(activeItem, language);
  const diag = localizedActive.diagnostic;
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 24]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <BlurTextReveal
              text={copy.headline}
              as="h1"
              className="text-[clamp(2.25rem,4.5vw,3.85rem)] font-extrabold tracking-tight text-[#18221D] dark:text-white leading-[1.06]"
            />

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="text-base sm:text-lg text-[#526058] dark:text-slate-300 leading-relaxed max-w-xl"
            >
              {copy.subtitle}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MovingBorderButton type="button" onClick={onAnalyzeClick}>
                <ScanLine className="w-4 h-4 shrink-0" />
                <span>{copy.primaryCta}</span>
              </MovingBorderButton>

              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_SNAPPY}
                onClick={onExploreFeaturesClick}
                className="group min-h-[48px] px-6 py-3 rounded-xl bg-white dark:bg-[#101B17] hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-100 font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
              >
                <TextRoll accentClassName="text-[#064E3B] dark:text-[#BEF264]">
                  {copy.secondaryCta}
                </TextRoll>
                <ArrowRight className="w-4 h-4 text-[#087F5B] dark:text-[#10B981] transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="text-xs sm:text-sm font-medium text-[#526058] dark:text-slate-400 pt-1"
            >
              {copy.highlightsLine}
            </motion.p>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            style={shouldReduceMotion ? undefined : { y: visualY }}
            className="lg:col-span-6"
          >
            <MovingBorderFrame className="shadow-[0_24px_60px_-20px_rgba(6,78,59,0.28)] aspect-[16/10] w-full">
              <div className="relative h-full w-full">
                <img
                  src="/src/assets/images/hero_food_inspection_1795682470131.jpg"
                  alt="Fresh produce prepared for visual food quality inspection"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {!shouldReduceMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#10B981]/25 to-[#BEF264]/35 border-b border-[#BEF264]/70 bv-scan-beam"
                  />
                )}

                <div
                  className="pointer-events-none absolute inset-4 sm:inset-5 bv-reticle-breathe"
                  aria-hidden="true"
                >
                  <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#BEF264]/80 rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#BEF264]/80 rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#BEF264]/80 rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#BEF264]/80 rounded-br-lg" />
                </div>

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="rounded-2xl bg-[#0B1411]/90 backdrop-blur-md border border-white/15 px-4 py-3 flex items-center justify-between gap-4 text-white"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#BEF264]">
                          <Sparkles className="w-3 h-3 shrink-0" />
                          <span className="truncate">{copy.previewTag}</span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
                          {diag.itemName} · {diag.verdictAction}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                        <span className="font-mono text-sm sm:text-base font-bold tabular-nums text-white">
                          <AnimatedNumber value={diag.freshnessScore} suffix="/100" />
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </MovingBorderFrame>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2.5 text-center sm:text-left">
              {copy.visualCaption}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
