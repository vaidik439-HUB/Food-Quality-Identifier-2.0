import React, { useMemo, useState } from 'react';
import { ArrowRight, Barcode, Camera, History, Search } from 'lucide-react';
import type { PantryItem, ScanHistoryEntry } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { APP20_STRINGS } from '../i18n/app20Strings';
import { formatRelativeTime } from '../utils/imageHelpers';
import { ProduceImage } from './ProduceImage';

interface ScanHistoryViewProps {
  language: SupportedLanguage;
  entries: ScanHistoryEntry[];
  pantryItems?: PantryItem[];
  onInspectItem?: (item: PantryItem) => void;
}

export const ScanHistoryView: React.FC<ScanHistoryViewProps> = ({
  language,
  entries,
  pantryItems = [],
  onInspectItem,
}) => {
  const copy = APP20_STRINGS[language].history;
  const [filter, setFilter] = useState<'all' | 'photo' | 'barcode'>('all');
  const [queryText, setQueryText] = useState('');

  const itemByName = useMemo(() => {
    const map = new Map<string, PantryItem>();
    for (const item of pantryItems) {
      const key = item.diagnostic.itemName.trim().toLowerCase();
      if (key && !map.has(key)) {
        map.set(key, item);
      }
    }
    return map;
  }, [pantryItems]);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return entries.filter((item) => {
      if (filter !== 'all' && item.scanType !== filter) return false;
      if (!q) return true;
      return (
        item.itemName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.engineUsed || '').toLowerCase().includes(q)
      );
    });
  }, [entries, filter, queryText]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18221D] dark:text-slate-100">
            {copy.title}
          </h1>
          <p className="text-sm text-[#526058] dark:text-slate-300 mt-1">{copy.subtitle}</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-white dark:bg-[#101B17] border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-[#18221D] dark:text-slate-100"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900/90 rounded-xl w-fit">
        {(
          [
            { id: 'all', label: copy.filterAll },
            { id: 'photo', label: copy.filterPhoto },
            { id: 'barcode', label: copy.filterBarcode },
          ] as Array<{ id: 'all' | 'photo' | 'barcode'; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === tab.id
                ? 'bg-white dark:bg-slate-800 text-[#18221D] dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bv-card rounded-2xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <History className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
            <p className="text-sm font-bold text-[#18221D] dark:text-slate-100">{copy.emptyTitle}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{copy.emptyHint}</p>
          </div>
        ) : (
          filtered.map((entry) => {
            const matchedItem = itemByName.get(entry.itemName.trim().toLowerCase());
            return (
              <div key={entry.id} className="p-4 sm:px-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  {matchedItem?.imageUrl ? (
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                      <ProduceImage
                        src={matchedItem.imageUrl}
                        alt={entry.itemName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-[#087F5B]/10 dark:bg-emerald-500/15 text-[#087F5B] dark:text-emerald-400 flex items-center justify-center shrink-0">
                      {entry.scanType === 'barcode' ? (
                        <Barcode className="w-5 h-5" />
                      ) : (
                        <Camera className="w-5 h-5" />
                      )}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#18221D] dark:text-slate-100 truncate">
                      {entry.itemName}
                    </p>
                    <p className="text-xs text-[#526058] dark:text-slate-400 truncate">
                      {entry.scanType === 'barcode' ? copy.barcodeBadge : copy.photoBadge} ·{' '}
                      {entry.category} · {formatRelativeTime(entry.scannedAt, language)}
                      {entry.engineUsed ? ` · ${entry.engineUsed}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    {typeof entry.freshnessScore === 'number' && (
                      <p className="font-mono text-sm font-bold text-[#087F5B] dark:text-[#10B981]">
                        {entry.freshnessScore}/100
                      </p>
                    )}
                    {entry.verdict && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{entry.verdict}</p>
                    )}
                  </div>

                  {matchedItem && onInspectItem && (
                    <button
                      type="button"
                      onClick={() => onInspectItem(matchedItem)}
                      aria-label={entry.itemName}
                      className="min-h-[36px] min-w-[36px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[#064E3B] dark:text-[#BEF264] flex items-center justify-center cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
