import { useMemo, useState } from 'react';
import {
  Search,
  X,
  BookOpen,
  Play,
  Check,
  Brain,
  Settings as SettingsIcon,
  Globe,
  RotateCcw,
} from 'lucide-react';
import type {
  AdhkarCategory,
  AuthenticDikr,
  DikrItem,
  HifdhProgressMap,
  Language,
  ReadingPrefs,
  ReadingRoutineCategory,
} from '../types';
import { t, type TranslationKey } from '../i18n';
import { AUTHENTIC_ADHKARS, getAdhkarCountForCategory, getAdhkarsByCategory } from '../data/adhkars';
import { normalizeArabic } from '../utils/arabic';
import { loadReadingProgress } from '../utils/storage';
import { AuthenticDikrModal } from './AuthenticDikrModal';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  dikrs: DikrItem[];
  hifdhProgress: HifdhProgressMap;
  readingPrefs: ReadingPrefs;
  onUpdateReadingPrefs: (prefs: ReadingPrefs) => void;
  showBackupReminder: boolean;
  onOpenSettings: () => void;
  onAddAuthenticDikr: (dikr: AuthenticDikr) => void;
  onStartReading: (category: ReadingRoutineCategory, restart?: boolean) => void;
  onStartHifdh: (targetId: string) => void;
}

type CategoryFilter = 'all' | AdhkarCategory;

const CATEGORY_TABS: readonly { id: CategoryFilter; labelKey: TranslationKey }[] = [
  { id: 'all', labelKey: 'catAll' },
  { id: 'morning', labelKey: 'catMorning' },
  { id: 'evening', labelKey: 'catEvening' },
  { id: 'after_prayer', labelKey: 'catAfterPrayer' },
  { id: 'sleep', labelKey: 'catSleep' },
  { id: 'general', labelKey: 'catGeneral' },
  { id: 'protection', labelKey: 'catProtection' },
];

const ROUTINE_CATEGORIES: readonly ReadingRoutineCategory[] = [
  'morning',
  'evening',
  'after_prayer',
  'sleep',
];

function isRoutineCategory(cat: CategoryFilter): cat is ReadingRoutineCategory {
  return (ROUTINE_CATEGORIES as readonly string[]).includes(cat);
}

export function LibraryScreen({
  lang,
  onChangeLang,
  dikrs,
  hifdhProgress,
  readingPrefs,
  onUpdateReadingPrefs,
  showBackupReminder,
  onOpenSettings,
  onAddAuthenticDikr,
  onStartReading,
  onStartHifdh,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDikr, setActiveDikr] = useState<AuthenticDikr | null>(null);

  const toggleLang = () => {
    if (lang === 'fr') onChangeLang('en');
    else if (lang === 'en') onChangeLang('ar');
    else onChangeLang('fr');
  };

  const addedLibraryIds = useMemo(() => {
    const ids = new Set<string>();
    const normalizedNames = new Set<string>();
    for (const d of dikrs) {
      if (d.libraryId) ids.add(d.libraryId);
      const norm = normalizeArabic(d.name);
      if (norm) normalizedNames.add(norm);
    }
    return { ids, normalizedNames };
  }, [dikrs]);

  const isDikrAdded = (item: AuthenticDikr) =>
    addedLibraryIds.ids.has(item.id) ||
    addedLibraryIds.normalizedNames.has(normalizeArabic(item.arabic));

  const filteredAdhkars = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? AUTHENTIC_ADHKARS
        : getAdhkarsByCategory(selectedCategory);

    const trimmed = searchQuery.trim();
    if (!trimmed) return base;

    const normQuery = normalizeArabic(trimmed);
    const lowerQuery = trimmed.toLowerCase();

    return base.filter(item => {
      if (normQuery && normalizeArabic(item.arabic).includes(normQuery)) return true;
      if (normQuery && normalizeArabic(item.title.ar).includes(normQuery)) return true;
      if (item.title.fr.toLowerCase().includes(lowerQuery)) return true;
      if (item.title.en.toLowerCase().includes(lowerQuery)) return true;
      if (item.translation.fr.toLowerCase().includes(lowerQuery)) return true;
      if (item.translation.en.toLowerCase().includes(lowerQuery)) return true;
      if (item.transliteration.toLowerCase().includes(lowerQuery)) return true;
      return false;
    });
  }, [selectedCategory, searchQuery]);

  const routineBannerInfo = useMemo(() => {
    if (!isRoutineCategory(selectedCategory)) return null;
    const routineItems = getAdhkarsByCategory(selectedCategory);
    const saved = loadReadingProgress(selectedCategory);
    const total = routineItems.length;

    if (!saved) {
      return { category: selectedCategory, status: 'idle' as const, done: 0, total };
    }
    if (saved.completed) {
      return { category: selectedCategory, status: 'completed' as const, done: total, total };
    }
    const done = routineItems.filter(item => (saved.remainingById[item.id] ?? 1) === 0).length;
    return {
      category: selectedCategory,
      status: done > 0 || saved.currentIndex > 0 ? ('in_progress' as const) : ('idle' as const),
      done: Math.max(done, saved.currentIndex),
      total,
    };
  }, [selectedCategory]);

  return (
    <div
      className="flex flex-col w-full max-w-md px-5 pt-5 pb-28 min-h-screen relative"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-5">
        <button
          type="button"
          onClick={onOpenSettings}
          className="relative p-2 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-colors shadow"
          title={t(lang, 'settingsTitle')}
        >
          <SettingsIcon size={18} />
          {showBackupReminder && (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-slate-900" />
          )}
        </button>

        <div className="text-center flex-1 px-2">
          <h1 className="text-lg font-bold text-white leading-tight">
            {t(lang, 'libraryTitle')}
          </h1>
          <p className="text-[11px] text-slate-400 mt-0.5">{t(lang, 'librarySubtitle')}</p>
        </div>

        <button
          type="button"
          onClick={toggleLang}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors text-xs font-semibold uppercase shadow"
        >
          <Globe size={14} />
          {lang}
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-3.5">
        <Search
          size={16}
          className={`absolute top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none ${
            lang === 'ar' ? 'right-3.5' : 'left-3.5'
          }`}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder={t(lang, 'searchPlaceholder')}
          className={`w-full bg-slate-800/80 border border-slate-700/80 rounded-xl py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 ${
            lang === 'ar' ? 'pr-10 pl-9' : 'pl-10 pr-9'
          }`}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className={`absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 ${
              lang === 'ar' ? 'left-2.5' : 'right-2.5'
            }`}
            aria-label={t(lang, 'hifdhClearBtn')}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-3 -mx-1 px-1">
        {CATEGORY_TABS.map(tab => {
          const active = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                active
                  ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-900/30'
                  : 'bg-slate-800/70 border-slate-700/70 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {t(lang, tab.labelKey)}
            </button>
          );
        })}
      </div>

      {/* Quick Routine Banner for Sequential Categories */}
      {routineBannerInfo && !searchQuery.trim() && (
        <div className="mb-4 p-4 rounded-2xl bg-gradient-to-br from-blue-900/40 via-slate-800/70 to-emerald-900/20 border border-blue-500/30 shadow-lg flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                <BookOpen size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  {t(
                    lang,
                    routineBannerInfo.category === 'morning'
                      ? 'readingRoutineMorning'
                      : routineBannerInfo.category === 'evening'
                        ? 'readingRoutineEvening'
                        : routineBannerInfo.category === 'after_prayer'
                          ? 'readingRoutineAfterPrayer'
                          : 'readingRoutineSleep'
                  )}
                </p>
                <p className="text-xs text-slate-400">
                  {routineBannerInfo.total} {t(lang, 'navDikrs').toLowerCase()}
                </p>
              </div>
            </div>

            {routineBannerInfo.status === 'completed' && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                {t(lang, 'completedTodayBadge')}
              </span>
            )}
          </div>

          {routineBannerInfo.status === 'completed' ? (
            <button
              type="button"
              onClick={() => onStartReading(routineBannerInfo.category, true)}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600/60 text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw size={15} />
              <span>{t(lang, 'restartReadingMode')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onStartReading(routineBannerInfo.category, false)}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 shadow-md shadow-blue-900/30"
            >
              <Play size={15} fill="currentColor" />
              <span>
                {routineBannerInfo.status === 'in_progress'
                  ? t(lang, 'resumeReadingMode', {
                      done: routineBannerInfo.done,
                      total: routineBannerInfo.total,
                    })
                  : t(lang, 'launchReadingMode')}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Results List */}
      {filteredAdhkars.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 py-16 text-slate-500 gap-3 text-center">
          <Search size={28} />
          <p className="text-sm">{t(lang, 'noResults')}</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {filteredAdhkars.map(item => {
            const added = isDikrAdded(item);
            const prog = hifdhProgress[item.id];
            const repCount = getAdhkarCountForCategory(
              item,
              selectedCategory === 'all' ? undefined : selectedCategory
            );

            const authColor =
              item.authenticity === 'quran'
                ? 'text-emerald-300 bg-emerald-500/15 border-emerald-500/25'
                : item.authenticity === 'sahih'
                  ? 'text-blue-300 bg-blue-500/15 border-blue-500/25'
                  : 'text-amber-300 bg-amber-500/15 border-amber-500/25';

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActiveDikr(item)}
                  className="w-full text-start bg-slate-800/45 hover:bg-slate-800/80 border border-slate-700/60 rounded-2xl p-4 flex flex-col gap-2.5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white leading-snug">
                      {item.title[lang]}
                    </h3>
                    <span className="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-900/70 text-blue-300 border border-slate-700/70">
                      {t(lang, 'timesCount', { count: repCount })}
                    </span>
                  </div>

                  <p
                    dir="rtl"
                    className={`${item.isQuran ? 'font-quran' : 'font-arabic'} text-lg text-slate-200 line-clamp-2 leading-loose text-right`}
                  >
                    {item.arabic}
                  </p>

                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${authColor}`}>
                      {item.authenticity === 'quran'
                        ? t(lang, 'authQuran')
                        : item.authenticity === 'sahih'
                          ? t(lang, 'authSahih')
                          : t(lang, 'authHasan')}
                    </span>

                    {added && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 flex items-center gap-1">
                        <Check size={10} />
                        {t(lang, 'alreadyAddedBadge')}
                      </span>
                    )}

                    {prog && prog.level > 0 && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/25 flex items-center gap-1">
                        <Brain size={10} />
                        {t(lang, 'hifdhLevelLabel', { level: prog.level })}
                      </span>
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Detail Modal */}
      <AuthenticDikrModal
        dikr={activeDikr}
        category={selectedCategory === 'all' ? undefined : selectedCategory}
        lang={lang}
        isAdded={activeDikr ? isDikrAdded(activeDikr) : false}
        hifdhProgress={activeDikr ? hifdhProgress[activeDikr.id] : undefined}
        prefs={readingPrefs}
        onUpdatePrefs={onUpdateReadingPrefs}
        onClose={() => setActiveDikr(null)}
        onAddToMyDikrs={onAddAuthenticDikr}
        onStartHifdh={onStartHifdh}
      />
    </div>
  );
}
