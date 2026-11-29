import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  Bell,
  BellRing,
  Calendar,
  Check,
  CheckCheck,
  RefreshCw,
  Settings,
  Trash2,
} from 'lucide-react';
import type {
  AppPage,
  NotificationRecord,
  UserSettingsRecord,
} from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { APP20_STRINGS } from '../i18n/app20Strings';
import { formatRelativeTime } from '../utils/imageHelpers';

interface NotificationCentreViewProps {
  language: SupportedLanguage;
  notifications: NotificationRecord[];
  settings: UserSettingsRecord;
  evaluating: boolean;
  onEvaluateNow: () => Promise<void>;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onDeleteNotification: (id: string) => void;
  onEnablePush: () => Promise<string | null>;
  onDisablePush: () => Promise<string | null>;
  onNavigatePage: (page: AppPage) => void;
}

type NotifFilter =
  | 'all'
  | 'unread'
  | 'urgent'
  | 'today'
  | 'tomorrow'
  | 'within_3_days'
  | 'within_7_days'
  | 'overdue';

export const NotificationCentreView: React.FC<NotificationCentreViewProps> = ({
  language,
  notifications,
  settings,
  evaluating,
  onEvaluateNow,
  onMarkRead,
  onMarkAllRead,
  onDeleteNotification,
  onEnablePush,
  onDisablePush,
  onNavigatePage,
}) => {
  const copy = APP20_STRINGS[language].notifications;
  const routes = APP20_STRINGS[language].routes;
  const [filter, setFilter] = useState<NotifFilter>('all');
  const [pushMessage, setPushMessage] = useState<string | null>(null);

  const pushSupported = typeof window !== 'undefined' && typeof Notification !== 'undefined';
  const pushPermission = pushSupported ? Notification.permission : 'unsupported';

  const filtered = useMemo(() => {
    return notifications.filter((n) => {
      if (filter === 'unread') return !n.read;
      if (filter === 'urgent') return n.severity === 'urgent';
      if (filter === 'today') return n.window === 'today' || n.daysRemaining === 0;
      if (filter === 'tomorrow') return n.window === '1_day' || n.daysRemaining === 1;
      if (filter === 'within_3_days') {
        return (
          n.window === '3_days' ||
          n.window === '1_day' ||
          n.window === 'today' ||
          (typeof n.daysRemaining === 'number' && n.daysRemaining >= 0 && n.daysRemaining <= 3)
        );
      }
      if (filter === 'within_7_days') {
        return typeof n.daysRemaining === 'number'
          ? n.daysRemaining >= 0 && n.daysRemaining <= 7
          : n.window !== 'overdue';
      }
      if (filter === 'overdue') {
        return n.window === 'overdue' || (typeof n.daysRemaining === 'number' && n.daysRemaining < 0);
      }
      return true;
    });
  }, [notifications, filter]);

  const handleEnablePushClick = async () => {
    const status = await onEnablePush();
    if (status) {
      setPushMessage(status);
    }
  };

  const handleDisablePushClick = async () => {
    const status = await onDisablePush();
    if (status) {
      setPushMessage(status);
    }
  };

  const filterChips: Array<{ id: NotifFilter; label: string }> = [
    { id: 'all', label: copy.filterAll },
    { id: 'unread', label: copy.filterUnread },
    { id: 'urgent', label: copy.filterUrgent },
    { id: 'today', label: copy.filterToday },
    { id: 'tomorrow', label: copy.filterTomorrow },
    { id: 'within_3_days', label: copy.filterWithin3d },
    { id: 'within_7_days', label: copy.filterWithin7d },
    { id: 'overdue', label: copy.filterOverdue },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18221D] dark:text-slate-100">
            {copy.title}
          </h1>
          <p className="text-sm text-[#526058] dark:text-slate-300 mt-1">{copy.subtitle}</p>
          <p className="font-mono text-xs text-[#087F5B] dark:text-[#10B981] mt-1">
            {copy.timezoneBadgeLabel}: {settings.timezone}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={evaluating}
            onClick={() => void onEvaluateNow()}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#087F5B] disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${evaluating ? 'animate-spin' : ''}`} />
            <span>{copy.checkNowBtn}</span>
          </button>
          <button
            type="button"
            onClick={onMarkAllRead}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#18221D] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCheck className="w-4 h-4 text-[#087F5B] dark:text-[#10B981]" />
            <span>{copy.markAllReadBtn}</span>
          </button>
        </div>
      </div>

      {/* Browser Push Card */}
      <div className="bv-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <BellRing className="w-5 h-5 text-[#087F5B] dark:text-[#10B981] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-[#18221D] dark:text-slate-100">
              {copy.pushCardTitle}
            </h2>
            <p className="text-xs text-[#526058] dark:text-slate-300">
              {!pushSupported
                ? copy.pushUnsupportedDesc
                : pushPermission === 'denied'
                  ? copy.pushDeniedDesc
                  : pushPermission === 'granted' && settings.pushEnabled
                    ? copy.pushEnabledDesc
                    : pushPermission === 'granted'
                      ? copy.pushPausedDesc
                      : copy.pushDisabledDesc}
            </p>
            {pushMessage && (
              <p className="text-xs font-medium text-[#087F5B] dark:text-[#10B981]">
                {pushMessage}
              </p>
            )}
          </div>
        </div>
        {pushSupported && pushPermission !== 'denied' && (
          pushPermission === 'granted' && settings.pushEnabled ? (
            <button
              type="button"
              onClick={() => void handleDisablePushClick()}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#18221D] dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-xs font-semibold shrink-0 cursor-pointer"
            >
              {copy.disablePushBtn}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleEnablePushClick()}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#087F5B] text-white text-xs font-semibold shrink-0 cursor-pointer"
            >
              {copy.enablePushBtn}
            </button>
          )
        )}
      </div>

      {/* Expiry Horizon Filter Bar & Workspace Shortcuts */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900/90 rounded-xl overflow-x-auto max-w-full">
          {filterChips.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                filter === f.id
                  ? 'bg-white dark:bg-slate-800 text-[#18221D] dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#18221D] dark:hover:text-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigatePage('calendar')}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#18221D] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>{routes.calendar}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('inventory')}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#18221D] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Archive className="w-3.5 h-3.5 text-[#087F5B]" />
            <span>{copy.viewInPantryBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('settings')}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#18221D] dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-slate-500" />
            <span>{routes.settings}</span>
          </button>
        </div>
      </div>

      {/* Notifications Feed */}
      <div className="bv-card rounded-2xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Bell className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
            <p className="text-sm font-bold text-[#18221D] dark:text-slate-100">{copy.emptyTitle}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {copy.emptyHint}
            </p>
          </div>
        ) : (
          filtered.map((n) => (
            <div
              key={n.id}
              className={`p-4 sm:px-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                n.read ? 'opacity-75' : 'bg-emerald-50/35 dark:bg-emerald-950/15'
              }`}
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      n.severity === 'urgent'
                        ? 'bg-rose-100 dark:bg-rose-950/70 text-[#DC2626] dark:text-rose-300'
                        : n.severity === 'warning'
                          ? 'bg-amber-100 dark:bg-amber-950/70 text-[#9A4600] dark:text-amber-300'
                          : 'bg-emerald-100 dark:bg-emerald-950/70 text-[#064E3B] dark:text-[#BEF264]'
                    }`}
                  >
                    {n.severity}
                  </span>
                  <h3 className="text-sm font-bold text-[#18221D] dark:text-slate-100">{n.title}</h3>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    · {formatRelativeTime(n.createdAt, language)}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">{n.message}</p>
                {n.safetyNote && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 inline-flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#EA7317] shrink-0 mt-0.5" />
                    <span>{n.safetyNote}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(n.id)}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#087F5B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{copy.markReadBtn}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onDeleteNotification(n.id)}
                  aria-label={copy.deleteBtn}
                  className="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#DC2626] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
