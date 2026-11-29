import React from 'react';
import {
  Archive,
  Bell,
  Home,
  LayoutDashboard,
  ScanLine,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { AppPage } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';
import { SPRING_SNAPPY } from '../utils/motionPresets';

interface MobileBottomNavProps {
  currentPage: AppPage;
  onNavigatePage: (page: AppPage) => void;
  language: SupportedLanguage;
  unreadNotificationCount?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  onNavigatePage,
  language,
  unreadNotificationCount = 0,
}) => {
  const nav = REDESIGN_STRINGS[language].nav;

  const items: Array<{
    page: AppPage;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    matchPages: AppPage[];
    badge?: number;
  }> = [
    {
      page: 'landing',
      label: nav.home,
      icon: Home,
      matchPages: ['landing'],
    },
    {
      page: 'scanner',
      label: nav.scanner,
      icon: ScanLine,
      matchPages: ['scanner', 'results'],
    },
    {
      page: 'inventory',
      label: nav.inventory,
      icon: Archive,
      matchPages: ['inventory', 'calendar'],
    },
    {
      page: 'notifications',
      label: nav.alerts,
      icon: Bell,
      matchPages: ['notifications'],
      badge: unreadNotificationCount > 0 ? unreadNotificationCount : undefined,
    },
    {
      page: 'dashboard',
      label: nav.dashboard,
      icon: LayoutDashboard,
      matchPages: ['dashboard', 'history', 'insights', 'assistant', 'settings'],
    },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-2.5 left-3 right-3 z-40 h-14 rounded-2xl bv-obsidian-dock grid grid-cols-5 items-center px-1.5"
      aria-label="Mobile Bottom Navigation"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = item.matchPages.includes(currentPage);
        return (
          <motion.button
            key={item.page}
            type="button"
            whileTap={{ scale: 0.93 }}
            onClick={() => onNavigatePage(item.page)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative min-h-[42px] rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer px-1 ${
              isActive ? 'text-[#BEF264] font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="mobileNavActiveBg"
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-xl bg-emerald-500/20 border border-emerald-400/25 -z-0"
                aria-hidden="true"
              />
            )}
            <div className="relative z-10">
              <Icon className="w-4 h-4 shrink-0" />
              {item.badge !== undefined && (
                <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#BA1A1A] text-white font-mono text-[9px] font-bold inline-flex items-center justify-center">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </div>
            <span className="relative z-10 text-[10px] leading-tight whitespace-nowrap truncate max-w-full">
              {item.label}
            </span>
          </motion.button>
        );
      })}
    </nav>
  );
};
