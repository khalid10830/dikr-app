import { useMemo, useState } from 'react';
import {
  Brain,
  Clock,
  CheckCircle2,
  Play,
  Sparkles,
  Settings as SettingsIcon,
  Globe,
  BookOpen,
} from 'lucide-react';
import type {
  AdhkarCategory,
  DikrItem,
  HifdhProgress,
  HifdhProgressMap,
  Language,
} from '../types';
import { t, type TranslationKey } from '../i18n';
import { AUTHENTIC_ADHKARS, getAdhkarsByCategory } from '../data/adhkars';
import {
  getDueHifdhItems,
  getHifdhSummaryStats,
  resolveHifdhTarget,
} from '../utils/hifdh';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  dikrs: DikrItem[];
  hifdhProgress: HifdhProgressMap;
  showBackupReminder: boolean;
  onOpenSettings: () => void;
  onStartPractice: (targetId: string) => void;
}

type PickerTab = AdhkarCategory | 'custom';

const PICKER_TABS: readonly { id: PickerTab; labelKey: TranslationKey }[] = [
  { id: 'morning', labelKey: 'catMorning' },
  { id: 'evening', labelKey: 'catEvening' },
  { id: 'after_prayer', labelKey: 'catAfterPrayer' },
  { id: 'sleep', labelKey: 'catSleep' },
  { id: 'general', labelKey: 'catGeneral' },
  { id: 'protection', labelKey: 'catProtection' },
  { id: 'custom', labelKey: 'hifdhCustomTab' },
];

function getStepNameKey(progress: HifdhProgress): TranslationKey {
  if (progress.level <= 1) return 'hifdhLevel1';
  if (progress.level === 2) return progress.subStep === 0 ? 'hifdhLevel2a' : 'hifdhLevel2b';
  if (progress.level === 3) return 'hifdhLevel3';
  if (progress.level === 4) return 'hifdhLevel4';
  return 'hifdhLevel5';
}

export function HifdhScreen({
  lang,
  onChangeLang,
  dikrs,
  hifdhProgress,
  showBackupReminder,
  onOpenSettings,
  onStartPractice,
}: Props) {
  const [selectedTab, setSelectedTab] = useState<PickerTab>('morning');
  const [now] = useState(() => Date.now());

  const toggleLang = () => {
    if (lang === 'fr') onChangeLang('en');
    else if (lang === 'en') onChangeLang('ar');
    else onChangeLang('fr');
  };

  const summary = useMemo(
    () => getHifdhSummaryStats(hifdhProgress, AUTHENTIC_ADHKARS, now, dikrs),
    [hifdhProgress, now, dikrs]
  );

  const dueItems = useMemo(
    () => getDueHifdhItems(hifdhProgress, now, dikrs),
    [hifdhProgress, now, dikrs]
  );

  const activeLearning = useMemo(() => {
    return Object.values(hifdhProgress)
      .filter(p => p.level >= 1)
      .map(p => ({
        progress: p,
        target: resolveHifdhTarget(p.targetId, lang, AUTHENTIC_ADHKARS, dikrs),
      }))
      .filter((entry): entry is { progress: HifdhProgress; target: NonNullable<typeof entry.target> } => entry.target !== null)
      .sort((a, b) => {
        // Due items first, then active in-progress, then mastered
        const aDue = a.progress.level >= 4 && a.progress.nextReviewAt <= now ? 0 : 1;
        const bDue = b.progress.level >= 4 && b.progress.nextReviewAt <= now ? 0 : 1;
        if (aDue !== bDue) return aDue - bDue;
        if (a.progress.level === 5 && b.progress.level !== 5) return 1;
        if (b.progress.level === 5 && a.progress.level !== 5) return -1;
        return b.progress.lastPracticedAt - a.progress.lastPracticedAt;
      });
  }, [hifdhProgress, lang, dikrs, now]);

  const customOnlyDikrs = useMemo(
    () => dikrs.filter(d => !d.libraryId),
    [dikrs]
  );

  const categoryItems = useMemo(() => {
    if (selectedTab === 'custom') return [];
    return getAdhkarsByCategory(selectedTab);
  }, [selectedTab]);

  const formatReviewDate = (ts: number) => {
    if (ts <= now) return t(lang, 'hifdhDueNow');
    return new Intl.DateTimeFormat(lang, {
      day: '2-digit',
      month: 'short',
    }).format(new Date(ts));
  };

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
            {t(lang, 'hifdhTitle')}
          </h1>
          <p className="text-[11px] text-slate-400 mt-0.5">{t(lang, 'hifdhSubtitle')}</p>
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

      {/* Due Reviews Banner */}
      {dueItems.length > 0 && (
        <div className="mb-5 p-4 rounded-2xl bg-gradient-to-br from-amber-950/50 via-slate-800/80 to-purple-950/40 border border-amber-500/35 shadow-lg flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
              <Clock size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold text-white">{t(lang, 'hifdhDueTitle')}</h2>
              <p className="text-xs text-amber-200/85">
                {t(lang, 'hifdhDueCount', {
                  count: dueItems.length,
                  min: Math.max(1, dueItems.length),
                })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onStartPractice(dueItems[0].targetId)}
            className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <Play size={14} fill="currentColor" />
            <span>{t(lang, 'hifdhStartReview')}</span>
          </button>
        </div>
      )}

      {/* Discreet Summary Counters */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 text-purple-300 flex items-center justify-center shrink-0">
            <Brain size={18} />
          </div>
          <div>
            <div className="text-xl font-bold text-white leading-none">
              {summary.inProgressCount}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">{t(lang, 'hifdhInProgress')}</div>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <div className="text-xl font-bold text-white leading-none">
              {summary.masteredCount}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">{t(lang, 'hifdhMastered')}</div>
          </div>
        </div>
      </div>

      {/* Active Learning List */}
      {activeLearning.length > 0 && (
        <section className="mb-7">
          <h2 className="text-sm font-semibold text-slate-200 mb-3">
            {t(lang, 'hifdhMyLearning')}
          </h2>
          <ul className="flex flex-col gap-3">
            {activeLearning.map(({ progress, target }) => {
              const isDue = progress.level >= 4 && progress.nextReviewAt <= now;
              const isMastered = progress.level === 5;
              return (
                <li
                  key={progress.targetId}
                  className={`bg-slate-800/50 border rounded-2xl p-4 flex flex-col gap-3 ${
                    isDue
                      ? 'border-amber-500/40'
                      : isMastered
                        ? 'border-emerald-500/30'
                        : 'border-slate-700/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-white truncate">
                        {target.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {t(lang, getStepNameKey(progress))}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                        isMastered
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                      }`}
                    >
                      {t(lang, 'hifdhLevelLabel', { level: progress.level })}
                    </span>
                  </div>

                  {/* 5-level gauge */}
                  <div className="grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map(lvl => (
                      <div
                        key={lvl}
                        className={`h-1.5 rounded-full transition-colors ${
                          lvl <= progress.level
                            ? isMastered
                              ? 'bg-emerald-400'
                              : 'bg-purple-400'
                            : 'bg-slate-700/80'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    {progress.level >= 4 ? (
                      <span
                        className={`text-[11px] ${isDue ? 'text-amber-300 font-semibold' : 'text-slate-400'}`}
                      >
                        {isDue
                          ? t(lang, 'hifdhDueNow')
                          : t(lang, 'hifdhNextReview', {
                              date: formatReviewDate(progress.nextReviewAt),
                            })}
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-500" />
                    )}

                    <button
                      type="button"
                      onClick={() => onStartPractice(progress.targetId)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        isDue
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                          : 'bg-purple-600/25 hover:bg-purple-600/40 text-purple-200 border border-purple-500/35'
                      }`}
                    >
                      {progress.level >= 4
                        ? t(lang, 'hifdhReviewBtn')
                        : t(lang, 'hifdhContinueBtn')}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Pick a New Dhikr Section */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-200">{t(lang, 'hifdhChooseNew')}</h2>
          {selectedTab !== 'custom' && (
            <span className="text-[11px] text-emerald-400 font-medium">
              {t(lang, 'hifdhPackProgress', {
                done: summary.byCategory[selectedTab].mastered,
                total: summary.byCategory[selectedTab].total,
              })}
            </span>
          )}
        </div>

        {/* Category / Custom Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {PICKER_TABS.map(tab => {
            const active = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedTab(tab.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                  active
                    ? 'bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-900/30'
                    : 'bg-slate-800/70 border-slate-700/70 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {t(lang, tab.labelKey)}
              </button>
            );
          })}
        </div>

        {selectedTab === 'custom' ? (
          customOnlyDikrs.length === 0 ? (
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 text-center text-xs text-slate-400 flex flex-col items-center gap-2">
              <BookOpen size={22} className="text-slate-500" />
              <p>{t(lang, 'hifdhNoCustom')}</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {customOnlyDikrs.map(custom => {
                const targetId = `custom:${custom.id}`;
                const prog = hifdhProgress[targetId];
                return (
                  <li
                    key={custom.id}
                    className="bg-slate-800/45 border border-slate-700/60 rounded-2xl p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium text-white truncate" dir="auto">
                        {custom.name}
                      </h3>
                      {prog && prog.level > 0 && (
                        <span className="text-[11px] text-purple-300">
                          {t(lang, 'hifdhLevelLabel', { level: prog.level })}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onStartPractice(targetId)}
                      className="shrink-0 px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/35 border border-purple-500/35 text-purple-200 text-xs font-semibold transition-colors"
                    >
                      {prog && prog.level > 0 ? t(lang, 'hifdhContinueBtn') : t(lang, 'hifdhStartBtn')}
                    </button>
                  </li>
                );
              })}
            </ul>
          )
        ) : (
          <ul className="flex flex-col gap-2.5">
            {categoryItems.map(item => {
              const prog = hifdhProgress[item.id];
              return (
                <li
                  key={item.id}
                  className="bg-slate-800/45 border border-slate-700/60 rounded-2xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-white leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p
                      dir="rtl"
                      className={`${item.isQuran ? 'font-quran' : 'font-arabic'} text-sm text-slate-400 truncate text-right mt-0.5`}
                    >
                      {item.arabic}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartPractice(item.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1 ${
                      prog?.level === 5
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25'
                        : 'bg-purple-600/20 hover:bg-purple-600/35 border border-purple-500/35 text-purple-200'
                    }`}
                  >
                    {prog?.level === 5 && <Sparkles size={12} />}
                    <span>
                      {prog && prog.level > 0
                        ? prog.level >= 4
                          ? t(lang, 'hifdhReviewBtn')
                          : t(lang, 'hifdhContinueBtn')
                        : t(lang, 'hifdhStartBtn')}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
