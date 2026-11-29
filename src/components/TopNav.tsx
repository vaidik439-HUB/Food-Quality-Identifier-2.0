import React, { useEffect, useRef, useState } from 'react';
import {
  Archive,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Compass,
  Globe,
  HelpCircle,
  History,
  Info,
  Layers,
  LayoutDashboard,
  Leaf,
  LogIn,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  ScanLine,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import type { User } from 'firebase/auth';
import {
  LANGUAGE_OPTIONS,
  TRANSLATIONS,
  type SupportedLanguage,
} from '../i18n/translations';
import { ADMIN_STRINGS } from '../i18n/adminStrings';
import { UPGRADE_STRINGS } from '../i18n/upgradeStrings';
import { LANDING_STRINGS } from '../i18n/landingStrings';
import { APP20_STRINGS } from '../i18n/app20Strings';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';
import type { AppPage } from '../types/bioveritas';
import type { LocalGuestProfile } from '../utils/localAuth';
import { EASE_OUT_EXPO } from '../utils/motionPresets';
import { TextRoll } from './MotionPrimitives';
import { PWAInstallButton } from './PWAInstallButton';

interface TopNavProps {
  user: User | null;
  guestProfile?: LocalGuestProfile | null;
  authReady: boolean;
  isAdmin?: boolean;
  currentPage: AppPage;
  unreadNotificationCount?: number;
  onNavigatePage: (page: AppPage) => void;
  onSignIn: () => void;
  onGuestSignIn?: () => void;
  onSignOut: () => void;
  language: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  user,
  guestProfile = null,
  authReady,
  isAdmin = false,
  currentPage,
  unreadNotificationCount = 0,
  onNavigatePage,
  onSignIn,
  onGuestSignIn,
  onSignOut,
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
}) => {
  const t = TRANSLATIONS[language];
  const landingNav = LANDING_STRINGS[language].nav;
  const guestStrings = UPGRADE_STRINGS[language].guestAuth;
  const adminStr = ADMIN_STRINGS[language];
  const themeStr = UPGRADE_STRINGS[language].theme;
  const routes = APP20_STRINGS[language].routes;
  const rNav = REDESIGN_STRINGS[language].nav;

  const [authMenuOpen, setAuthMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const authMenuRef = useRef<HTMLDivElement | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (authMenuRef.current && !authMenuRef.current.contains(target)) {
        setAuthMenuOpen(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(target)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const isSignedIn = Boolean(user || guestProfile);
  const isUnverifiedEmailUser = Boolean(user && !user.emailVerified);
  const firstName = user
    ? user.displayName?.split(' ')[0] || user.email?.split('@')[0] || t.auth.account
    : guestProfile
      ? guestStrings.guestBadge
      : t.auth.account;

  const currentLangMeta =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];

  const primaryPageLinks: Array<{
    page: AppPage;
    label: string;
    activeMatch?: AppPage[];
  }> = [
    { page: 'landing', label: rNav.home },
    { page: 'features', label: rNav.features },
    { page: 'how-it-works', label: rNav.howItWorks },
    { page: 'scanner', label: rNav.scanner, activeMatch: ['scanner', 'results'] },
    { page: 'mobile-app', label: rNav.mobileApp },
    { page: 'about', label: rNav.about },
    ...(isSignedIn ? [{ page: 'dashboard' as AppPage, label: rNav.dashboard }] : []),
  ];

  const handlePageSelect = (page: AppPage) => {
    setMobileMenuOpen(false);
    setAuthMenuOpen(false);
    onNavigatePage(page);
  };

  return (
    <header className="sticky top-0 z-40 bv-sticky-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2.5">
        {/* Left: Clean Brand Mark + Wordmark */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => handlePageSelect('landing')}
          className="min-w-0 inline-flex items-center gap-2 sm:gap-2.5 text-sm sm:text-base xl:text-lg font-extrabold tracking-tight text-[#18221D] dark:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#064E3B]"
        >
          <span
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#064E3B] dark:bg-[#087F5B] flex items-center justify-center text-white shadow-sm shrink-0"
            aria-hidden="true"
          >
            <Leaf className="w-4 h-4 text-[#BEF264]" />
          </span>
          <span className="truncate">{t.appName}</span>
        </motion.button>

        {/* Center: Clean Commercial SaaS Navigation */}
        <nav
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          aria-label="Primary Navigation"
        >
          {primaryPageLinks.map((item) => {
            const isActive = item.activeMatch
              ? item.activeMatch.includes(currentPage)
              : currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handlePageSelect(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative px-2.5 xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#064E3B] dark:text-[#BEF264] bg-[#087F5B]/10 dark:bg-emerald-500/15'
                    : 'text-[#526058] dark:text-slate-300 hover:text-[#064E3B] dark:hover:text-white hover:bg-[#087F5B]/5 dark:hover:bg-white/5'
                }`}
              >
                <TextRoll>{item.label}</TextRoll>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-[#087F5B] dark:bg-[#10B981] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Notifications, Language, Theme, Account, Primary Scan CTA & Mobile Drawer */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Notifications Bell */}
          <button
            type="button"
            onClick={() => handlePageSelect('notifications')}
            aria-label={`${routes.notifications} (${unreadNotificationCount})`}
            title={routes.notifications}
            className={`relative min-h-[38px] min-w-[38px] sm:min-h-[40px] sm:min-w-[40px] px-2 sm:px-2.5 py-2 rounded-xl border inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F5B] ${
              currentPage === 'notifications'
                ? 'bg-[#064E3B] text-white border-[#064E3B]'
                : 'bg-white dark:bg-[#101B17] hover:bg-slate-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-100'
            }`}
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#BA1A1A] text-white font-mono text-[10px] font-bold inline-flex items-center justify-center">
                {unreadNotificationCount > 99 ? '99+' : unreadNotificationCount}
              </span>
            )}
          </button>

          {/* Compact Language Dropdown */}
          <div className="relative hidden sm:block" ref={langMenuRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-expanded={langMenuOpen}
              aria-label={t.languageLabel}
              className="min-h-[40px] px-2.5 py-2 rounded-xl bg-white dark:bg-[#101B17] hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#18221D] dark:text-slate-100 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F5B]"
            >
              <Globe className="w-3.5 h-3.5 text-[#087F5B] dark:text-[#10B981]" />
              <span className="hidden md:inline">{currentLangMeta.nativeLabel}</span>
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  className="absolute right-0 top-12 w-44 rounded-2xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 shadow-xl p-1.5 z-50 origin-top-right"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        onChangeLanguage(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full min-h-[38px] px-3 py-1.5 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                        language === opt.code
                          ? 'bg-[#064E3B] text-white'
                          : 'text-[#18221D] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt.nativeLabel}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dark / Light Mode Toggle (visible >= sm in top bar; in drawer on mobile) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? themeStr.switchToLight : themeStr.switchToDark}
            title={theme === 'dark' ? themeStr.switchToLight : themeStr.switchToDark}
            className="hidden sm:inline-flex min-h-[40px] min-w-[40px] px-2.5 py-2 rounded-xl bg-white dark:bg-[#101B17] hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-100 items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F5B]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 45, scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="inline-flex"
                >
                  <Sun className="w-4 h-4 text-[#BEF264]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 45, scale: 0.7, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -45, scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="inline-flex"
                >
                  <Moon className="w-4 h-4 text-[#064E3B]" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Account & Kitchen Workspace Dropdown */}
          <div className="relative" ref={authMenuRef}>
            {!authReady ? (
              <span className="text-xs text-slate-600 dark:text-slate-400 px-2 whitespace-nowrap">
                {t.auth.connecting}
              </span>
            ) : isSignedIn ? (
              <>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setAuthMenuOpen((v) => !v)}
                  aria-expanded={authMenuOpen}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl bg-white dark:bg-[#101B17] hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F5B]"
                >
                  {isUnverifiedEmailUser ? (
                    <ShieldAlert className="w-3.5 h-3.5 text-[#EA7317] shrink-0" />
                  ) : (
                    <UserCheck className="w-3.5 h-3.5 text-[#087F5B] dark:text-[#10B981] shrink-0" />
                  )}
                  <span className="max-w-[76px] truncate hidden sm:inline">{firstName}</span>
                </motion.button>

                <AnimatePresence>
                  {authMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      className="absolute right-0 top-12 w-64 rounded-2xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 shadow-xl p-2 space-y-1 z-50 origin-top-right max-h-[82vh] overflow-y-auto"
                    >
                      {isUnverifiedEmailUser && (
                        <button
                          type="button"
                          onClick={() => handlePageSelect('verify-email')}
                          className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-[#9A4600] dark:text-amber-200 text-xs font-semibold flex items-center gap-2 text-left cursor-pointer"
                        >
                          <ShieldAlert className="w-4 h-4 shrink-0" />
                          <span>{routes.verifyEmail}</span>
                        </button>
                      )}
                      <p className="px-3 pt-1 pb-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {rNav.workspaceGroup}
                      </p>
                      {(
                        [
                          { page: 'dashboard', label: rNav.dashboard, icon: LayoutDashboard, tone: 'text-[#087F5B]' },
                          { page: 'inventory', label: rNav.inventory, icon: Archive, tone: 'text-[#087F5B]' },
                          { page: 'calendar', label: routes.calendar, icon: Calendar, tone: 'text-[#2563EB]' },
                          { page: 'notifications', label: rNav.alerts, icon: Bell, tone: 'text-[#EA7317]' },
                          { page: 'history', label: rNav.history, icon: History, tone: 'text-[#2563EB]' },
                          { page: 'storage-guide', label: rNav.storageGuide, icon: BookOpen, tone: 'text-[#087F5B]' },
                          { page: 'insights', label: rNav.insights, icon: BarChart3, tone: 'text-[#087F5B]' },
                          { page: 'assistant', label: rNav.assistant, icon: MessageSquare, tone: 'text-[#2563EB]' },
                          { page: 'business', label: rNav.business, icon: ClipboardCheck, tone: 'text-slate-500' },
                          { page: 'contact', label: rNav.contact, icon: HelpCircle, tone: 'text-slate-500' },
                          { page: 'settings', label: rNav.settings, icon: Settings, tone: 'text-slate-500' },
                        ] as Array<{ page: AppPage; label: string; icon: React.ComponentType<{ className?: string }>; tone: string }>
                      ).map((entry) => {
                        const Icon = entry.icon;
                        return (
                          <button
                            key={entry.page}
                            type="button"
                            onClick={() => handlePageSelect(entry.page)}
                            className={`w-full min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 text-left cursor-pointer ${
                              currentPage === entry.page
                                ? 'bg-[#087F5B]/12 text-[#064E3B] dark:text-[#BEF264]'
                                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-[#18221D] dark:text-slate-100'
                            }`}
                          >
                            <Icon className={`w-4 h-4 shrink-0 ${entry.tone}`} />
                            <span>{entry.label}</span>
                          </button>
                        );
                      })}
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handlePageSelect('admin')}
                          className="w-full min-h-[36px] px-3 py-1.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 hover:bg-emerald-100/80 text-[#064E3B] dark:text-[#BEF264] text-xs font-semibold flex items-center gap-2 text-left cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4 shrink-0" />
                          <span>{rNav.admin}</span>
                        </button>
                      )}
                      <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMenuOpen(false);
                          onSignOut();
                        }}
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 text-[#BA1A1A] dark:text-rose-300 text-xs font-semibold flex items-center gap-2 text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 shrink-0" />
                        <span>{user ? t.auth.signOutTitle : guestStrings.guestSignOut}</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setAuthMenuOpen((v) => !v)}
                  aria-expanded={authMenuOpen}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl bg-white dark:bg-[#101B17] hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F5B]"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#064E3B] dark:text-[#BEF264]" />
                  <span>{t.auth.signIn}</span>
                </motion.button>

                <AnimatePresence>
                  {authMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      className="absolute right-0 top-12 w-64 rounded-2xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 shadow-xl p-2 space-y-1.5 z-50 origin-top-right"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMenuOpen(false);
                          onSignIn();
                        }}
                        className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[#064E3B] hover:bg-[#087F5B] text-white text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer text-left"
                      >
                        <LogIn className="w-4 h-4 shrink-0" />
                        <span>{adminStr.signInCta}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePageSelect('login')}
                        className="w-full min-h-[38px] px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-[#18221D] dark:text-slate-100 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer text-left"
                      >
                        <LogIn className="w-4 h-4 text-[#087F5B] shrink-0" />
                        <span>{routes.login}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePageSelect('register')}
                        className="w-full min-h-[38px] px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-[#18221D] dark:text-slate-100 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer text-left"
                      >
                        <UserPlus className="w-4 h-4 text-[#2563EB] shrink-0" />
                        <span>{routes.register}</span>
                      </button>
                      {onGuestSignIn && (
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMenuOpen(false);
                            onGuestSignIn();
                          }}
                          className="w-full min-h-[38px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-100 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer text-left"
                        >
                          <Sparkles className="w-4 h-4 text-[#087F5B] dark:text-[#BEF264] shrink-0" />
                          <span>{guestStrings.continueAsGuest}</span>
                        </button>
                      )}
                      <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                      <button
                        type="button"
                        onClick={() => handlePageSelect('storage-guide')}
                        className="w-full min-h-[36px] px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-[#526058] dark:text-slate-300 text-xs font-semibold flex items-center gap-2 text-left cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 text-[#087F5B] shrink-0" />
                        <span>{rNav.storageGuide}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePageSelect('contact')}
                        className="w-full min-h-[36px] px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-[#526058] dark:text-slate-300 text-xs font-semibold flex items-center gap-2 text-left cursor-pointer"
                      >
                        <HelpCircle className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>{rNav.contact}</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>

          {/* Primary Commercial CTA: Start Scanning */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => handlePageSelect('scanner')}
            className="bv-btn-sheen hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#064E3B] hover:bg-[#087F5B] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            <ScanLine className="w-3.5 h-3.5 text-[#BEF264]" />
            <span>{rNav.startScanningCta}</span>
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={landingNav.menuLabel}
            className="lg:hidden min-h-[38px] min-w-[38px] sm:min-h-[40px] sm:min-w-[40px] rounded-xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-100 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F5B]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#064E3B] via-[#10B981] to-[#BEF264]"
      />

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101B17] px-4 py-4 space-y-4 shadow-lg max-h-[82vh] overflow-y-auto"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2">
                {rNav.home} &amp; {rNav.features}
              </p>
              <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Website Navigation">
                {(
                  [
                    { page: 'landing', label: rNav.home, icon: Leaf },
                    { page: 'scanner', label: rNav.scanner, icon: ScanLine },
                    { page: 'features', label: rNav.features, icon: Layers },
                    { page: 'how-it-works', label: rNav.howItWorks, icon: Compass },
                    { page: 'mobile-app', label: rNav.mobileApp, icon: Smartphone },
                    { page: 'about', label: rNav.about, icon: Info },
                    { page: 'contact', label: rNav.contact, icon: HelpCircle },
                  ] as Array<{ page: AppPage; label: string; icon: React.ComponentType<{ className?: string }> }>
                ).map((item) => {
                  const Icon = item.icon;
                  const active = currentPage === item.page;
                  return (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() => handlePageSelect(item.page)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#064E3B] text-white'
                          : 'bg-slate-50 dark:bg-slate-800/80 text-[#18221D] dark:text-slate-100'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#BEF264]' : 'text-[#087F5B]'}`} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2">
                {rNav.workspaceGroup}
              </p>
              <nav className="grid grid-cols-2 gap-2" aria-label="Mobile App Navigation">
                {(
                  [
                    { page: 'dashboard', label: rNav.dashboard, icon: LayoutDashboard },
                    { page: 'inventory', label: rNav.inventory, icon: Archive },
                    { page: 'calendar', label: routes.calendar, icon: Calendar },
                    { page: 'notifications', label: rNav.alerts, icon: Bell },
                    { page: 'history', label: rNav.history, icon: History },
                    { page: 'storage-guide', label: rNav.storageGuide, icon: BookOpen },
                    { page: 'insights', label: rNav.insights, icon: BarChart3 },
                    { page: 'assistant', label: rNav.assistant, icon: MessageSquare },
                    { page: 'business', label: rNav.business, icon: ClipboardCheck },
                    { page: 'settings', label: rNav.settings, icon: Settings },
                  ] as Array<{ page: AppPage; label: string; icon: React.ComponentType<{ className?: string }> }>
                ).map((item) => {
                  const Icon = item.icon;
                  const active = currentPage === item.page;
                  return (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() => handlePageSelect(item.page)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#087F5B] text-white'
                          : 'bg-slate-50 dark:bg-slate-800/80 text-[#18221D] dark:text-slate-100'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#BEF264]' : 'text-[#087F5B]'}`} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handlePageSelect('admin')}
                    className="min-h-[42px] px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-left text-xs font-semibold text-[#064E3B] dark:text-emerald-300 flex items-center gap-2 col-span-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{rNav.admin}</span>
                  </button>
                )}
              </nav>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PWAInstallButton language={language} compact />
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-pressed={theme === 'dark'}
                  aria-label={theme === 'dark' ? themeStr.switchToLight : themeStr.switchToDark}
                  className="min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#18221D] dark:text-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-3.5 h-3.5 text-[#BEF264]" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-[#064E3B]" />
                  )}
                  <span>{theme === 'dark' ? themeStr.switchToLight : themeStr.switchToDark}</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onChangeLanguage(opt.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                      language === opt.code
                        ? 'bg-[#064E3B] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-[#18221D] dark:text-slate-200'
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
