import React, { useMemo } from 'react';
import {
  Archive,
  Bell,
  Clock,
  ScanLine,
  Settings,
  ArrowRight,
  History,
  Leaf,
  AlertTriangle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  AppPage,
  NotificationRecord,
  PantryItem,
  ScanHistoryEntry,
} from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { APP20_STRINGS } from '../i18n/app20Strings';
import { V2_STRINGS } from '../i18n/v2Strings';
import { AnimatedNumber } from './AnimatedNumber';

interface UserDashboardViewProps {
  language: SupportedLanguage;
  pantryItems: PantryItem[];
  notifications: NotificationRecord[];
  scanHistory: ScanHistoryEntry[];
  onNavigatePage: (page: AppPage) => void;
  onInspectItem: (item: PantryItem) => void;
}

function daysUntil(expiryDate?: string): number | null {
  if (!expiryDate) return null;
  const target = new Date(`${expiryDate}T00:00:00`).getTime();
  if (Number.isNaN(target)) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target - today.getTime()) / (24 * 60 * 60 * 1000));
}

export const UserDashboardView: React.FC<UserDashboardViewProps> = ({
  language,
  pantryItems,
  notifications,
  scanHistory,
  onNavigatePage,
  onInspectItem,
}) => {
  const copy = APP20_STRINGS[language].dashboard;
  const zonesStr = V2_STRINGS[language].pantry2.zones;

  const activeItems = useMemo(
    () => pantryItems.filter((i) => i.status === 'active'),
    [pantryItems]
  );

  const expiryStats = useMemo(() => {
    let today = 0;
    let within3d = 0;
    let within7d = 0;
    let overdue = 0;
    for (const item of activeItems) {
      const d = daysUntil(item.expiryDate);
      if (d === null) continue;
      if (d < 0) overdue += 1;
      else if (d === 0) {
        today += 1;
        within3d += 1;
        within7d += 1;
      } else if (d <= 3) {
        within3d += 1;
        within7d += 1;
      } else if (d <= 7) {
        within7d += 1;
      }
    }
    return { today, within3d, within7d, overdue };
  }, [activeItems]);

  const expiringQueue = useMemo(() => {
    return activeItems
      .map((item) => ({ item, days: daysUntil(item.expiryDate) }))
      .filter(
        ({ item, days }) =>
          (days !== null && days <= 3) || item.diagnostic.freshnessScore < 85
      )
      .sort((a, b) => (a.days ?? 99) - (b.days ?? 99))
      .slice(0, 6);
  }, [activeItems]);

  const unreadAlertsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const urgentUnreadCount = useMemo(
    () => notifications.filter((n) => !n.read && n.severity === 'urgent').length,
    [notifications]
  );

  const wasteStats = useMemo(() => {
    const consumed = pantryItems.filter((i) => i.status === 'consumed');
    const discarded = pantryItems.filter(
      (i) => i.status === 'discarded' || i.status === 'composted'
    );
    const savedKg = consumed.reduce((acc, i) => acc + (i.estimatedWeightKg || 0), 0);
    const savedUsd = consumed.reduce((acc, i) => acc + (i.estimatedValueUsd || 0), 0);
    const totalResolved = consumed.length + discarded.length;
    const preventionRate =
      totalResolved > 0 ? Math.round((consumed.length / totalResolved) * 100) : 100;
    return {
      consumedCount: consumed.length,
      discardedCount: discarded.length,
      savedKg,
      savedUsd,
      preventionRate,
    };
  }, [pantryItems]);

  const categoryData = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of activeItems) {
      const cat = item.diagnostic.category?.trim() || 'Food';
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [activeItems]);

  const zoneSummary = useMemo(() => {
    const counts: Record<string, number> = {
      fridge: 0,
      crisper: 0,
      freezer: 0,
      pantry: 0,
      counter: 0,
    };
    for (const item of activeItems) {
      const z =
        item.storageZone ||
        (item.storageCondition.includes('Crisper')
          ? 'crisper'
          : item.storageCondition.includes('Countertop')
            ? 'counter'
            : 'fridge');
      counts[z] = (counts[z] || 0) + 1;
    }
    return [
      { label: zonesStr.fridge, count: counts.fridge },
      { label: zonesStr.crisper, count: counts.crisper },
      { label: zonesStr.freezer, count: counts.freezer },
      { label: zonesStr.pantry, count: counts.pantry },
      { label: zonesStr.counter, count: counts.counter },
    ];
  }, [activeItems, zonesStr]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F2937] dark:text-slate-100">
            {copy.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{copy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigatePage('scanner')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#087F5B] hover:bg-[#066346] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ScanLine className="w-4 h-4" />
            <span>{copy.quickScanBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('inventory')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#1F2937] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Archive className="w-4 h-4 text-[#087F5B] dark:text-emerald-400" />
            <span>{copy.openInventoryBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('notifications')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#1F2937] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Bell className="w-4 h-4 text-[#EA7317]" />
            <span>{copy.openNotificationsBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('settings')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#1F2937] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>{copy.openSettingsBtn}</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Strip */}
      <div className="bv-card rounded-2xl grid grid-cols-2 lg:grid-cols-6 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-slate-800">
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{copy.kpiTotalSaved}</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-[#1F2937] dark:text-slate-100 mt-1">
            <AnimatedNumber value={pantryItems.length} />
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {copy.kpiActive}: {activeItems.length}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{copy.kpiToday}</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-[#EA7317] dark:text-amber-300 mt-1">
            <AnimatedNumber value={expiryStats.today} />
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{copy.kpiWithin3d}</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-[#9A4600] dark:text-amber-300 mt-1">
            <AnimatedNumber value={expiryStats.within3d} />
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{copy.kpiWithin7d}</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-[#087F5B] dark:text-emerald-400 mt-1">
            <AnimatedNumber value={expiryStats.within7d} />
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{copy.kpiOverdue}</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-[#DC2626] dark:text-rose-400 mt-1">
            <AnimatedNumber value={expiryStats.overdue} />
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{copy.kpiTotalScans}</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-[#2563EB] dark:text-sky-400 mt-1">
            <AnimatedNumber value={scanHistory.length} />
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Urgent Queue + Waste Reduction Stats */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bv-card rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-slate-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#EA7317]" />
                <span>{copy.expiringQueueTitle}</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigatePage('calendar')}
                className="text-xs font-semibold text-[#087F5B] dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{APP20_STRINGS[language].routes.calendar}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {expiringQueue.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                {copy.noExpiringSoon}
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {expiringQueue.map(({ item, days }) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onInspectItem(item)}
                    className="w-full p-4 sm:px-5 text-left flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/45 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#1F2937] dark:text-slate-100 truncate">
                        {item.diagnostic.itemName}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.expiryDate ? `${item.expiryDate} · ` : ''}
                        {item.diagnostic.shelfLifeEstimate}
                      </p>
                    </div>
                    <span
                      className={`font-mono text-xs font-bold shrink-0 px-2.5 py-1 rounded-md ${
                        days !== null && days < 0
                          ? 'bg-rose-50 dark:bg-rose-950/60 text-[#DC2626] dark:text-rose-300'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-[#9A4600] dark:text-amber-300'
                      }`}
                    >
                      {days !== null
                        ? days < 0
                          ? `${Math.abs(days)} ${copy.daysOverdueShort}`
                          : days === 0
                            ? APP20_STRINGS[language].notifications.filterToday
                            : `${days} ${copy.daysLeftShort}`
                        : `${item.diagnostic.freshnessScore}%`}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Food Waste Reduction Card */}
          <div className="bv-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-slate-100 inline-flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#087F5B] dark:text-emerald-400" />
                <span>{copy.wasteStatsTitle}</span>
              </h2>
              <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-emerald-400">
                {wasteStats.preventionRate}% {copy.keptPctLabel}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200/70 dark:border-emerald-500/25 p-3">
                <p className="text-slate-600 dark:text-slate-300">{copy.wasteSavedLabel}</p>
                <p className="font-mono text-base font-bold text-[#066346] dark:text-emerald-300 mt-1">
                  {wasteStats.savedKg.toFixed(1)} kg · ${wasteStats.savedUsd.toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-100 dark:border-slate-800 p-3">
                <p className="text-slate-500 dark:text-slate-400">{copy.consumedCountLabel}</p>
                <p className="font-mono text-lg font-bold text-[#1F2937] dark:text-slate-100 mt-1">
                  {wasteStats.consumedCount}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-100 dark:border-slate-800 p-3">
                <p className="text-slate-500 dark:text-slate-400">{copy.discardedCountLabel}</p>
                <p className="font-mono text-lg font-bold text-[#9A4600] dark:text-amber-300 mt-1">
                  {wasteStats.discardedCount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Food Categories Chart, Notification Summary & Recent History */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bv-card rounded-2xl p-5 space-y-3">
            <h2 className="text-sm font-bold text-[#1F2937] dark:text-slate-100">
              {copy.foodCategoriesTitle}
            </h2>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical" margin={{ left: 10, right: 16 }}>
                  <XAxis type="number" allowDecimals={false} hide />
                  <YAxis
                    type="category"
                    dataKey="category"
                    width={108}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '10px',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" fill="#087F5B" radius={[0, 6, 6, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
              {zoneSummary.map((z) => (
                <span key={z.label} className="font-mono">
                  {z.label.split(' ')[0]}: {z.count}
                </span>
              ))}
            </div>
          </div>

          <div className="bv-card rounded-2xl p-5 flex items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-[#1F2937] dark:text-slate-100 inline-flex items-center gap-1.5">
                {urgentUnreadCount > 0 ? (
                  <AlertTriangle className="w-4 h-4 text-[#DC2626]" />
                ) : (
                  <Bell className="w-4 h-4 text-[#087F5B]" />
                )}
                <span>{copy.notifSummaryTitle}</span>
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {copy.kpiUnreadAlerts}: <span className="font-mono font-bold">{unreadAlertsCount}</span> ·{' '}
                {copy.urgentAlertsLabel}: <span className="font-mono font-bold text-[#DC2626] dark:text-rose-400">{urgentUnreadCount}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('notifications')}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#087F5B]/10 dark:bg-emerald-500/15 text-[#066346] dark:text-emerald-300 text-xs font-semibold shrink-0 cursor-pointer"
            >
              {copy.openNotificationsBtn}
            </button>
          </div>

          <div className="bv-card rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#1F2937] dark:text-slate-100 inline-flex items-center gap-1.5">
                <History className="w-4 h-4 text-[#087F5B] dark:text-emerald-400" />
                <span>{copy.recentScansTitle}</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigatePage('history')}
                className="text-xs font-semibold text-[#087F5B] dark:text-emerald-400 hover:underline cursor-pointer"
              >
                {APP20_STRINGS[language].routes.history}
              </button>
            </div>
            {scanHistory.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                {copy.noRecentScans}
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {scanHistory.slice(0, 4).map((entry) => (
                  <div key={entry.id} className="px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-[#1F2937] dark:text-slate-100 truncate">
                        {entry.itemName}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {entry.scanType} · {new Date(entry.scannedAt).toLocaleDateString()}
                      </p>
                    </div>
                    {typeof entry.freshnessScore === 'number' && (
                      <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-emerald-400">
                        {entry.freshnessScore}/100
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

