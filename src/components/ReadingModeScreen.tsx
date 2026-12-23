import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  Check,
  Minus,
  Plus,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import type {
  DikrSession,
  Language,
  ReadingPrefs,
  ReadingRoutineCategory,
  ReadingRoutineProgress,
} from '../types';
import { t, type TranslationKey } from '../i18n';
import { getAdhkarCountForCategory, getAdhkarsByCategory } from '../data/adhkars';
import {
  getTodayDateKey,
  loadReadingProgress,
  saveReadingProgress,
} from '../utils/storage';
import { triggerVibration } from '../utils/feedback';

interface Props {
  lang: Language;
  category: ReadingRoutineCategory;
  restart?: boolean;
  prefs: ReadingPrefs;
  onUpdatePrefs: (prefs: ReadingPrefs) => void;
  onBack: () => void;
  onCompleteRoutine: (session: Omit<DikrSession, 'id'>) => void;
  onViewJournal: () => void;
}

const FONT_SIZE_ORDER: readonly ReadingPrefs['fontSize'][] = ['sm', 'md', 'lg', 'xl'];

const ARABIC_SIZE_CLASSES: Record<ReadingPrefs['fontSize'], string> = {
  sm: 'text-xl',
  md: 'text-2xl',
  lg: 'text-3xl',
  xl: 'text-4xl',
};

function getRoutineTitleKey(category: ReadingRoutineCategory): TranslationKey {
  switch (category) {
    case 'morning':
      return 'readingRoutineMorning';
    case 'evening':
      return 'readingRoutineEvening';
    case 'after_prayer':
      return 'readingRoutineAfterPrayer';
    case 'sleep':
      return 'readingRoutineSleep';
  }
}

export function ReadingModeScreen({
  lang,
  category,
  restart = false,
  prefs,
  onUpdatePrefs,
  onBack,
  onCompleteRoutine,
  onViewJournal,
}: Props) {
  const items = useMemo(() => getAdhkarsByCategory(category), [category]);

  const [state, setState] = useState<ReadingRoutineProgress>(() => {
    const dateKey = getTodayDateKey();
    if (!restart) {
      const saved = loadReadingProgress(category);
      if (saved && !saved.completed) {
        return saved;
      }
    }
    const remainingById: Record<string, number> = {};
    for (const item of items) {
      remainingById[item.id] = getAdhkarCountForCategory(item, category);
    }
    return {
      dateKey,
      category,
      currentIndex: 0,
      remainingById,
      startedAt: Date.now(),
      completed: false,
    };
  });

  const [virtueOpen, setVirtueOpen] = useState(false);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const hasLoggedCompletionRef = useRef(false);
  const isFinalizingRef = useRef(false);
  const startedAtRef = useRef(state.startedAt);

  useEffect(() => {
    startedAtRef.current = state.startedAt;
  }, [state.startedAt]);

  // Persist daily progress whenever state updates
  useEffect(() => {
    saveReadingProgress(state);
  }, [state]);

  // Clear pending auto-advance timeout on unmount
  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  const clearAutoAdvance = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  };

  const totalRecitations = useMemo(
    () => items.reduce((acc, item) => acc + getAdhkarCountForCategory(item, category), 0),
    [items, category]
  );

  const completedCardsCount = useMemo(
    () => items.filter(item => (state.remainingById[item.id] ?? 1) === 0).length,
    [items, state.remainingById]
  );

  const currentItem = items[state.currentIndex] ?? items[0];
  const currentTarget = currentItem ? getAdhkarCountForCategory(currentItem, category) : 1;
  const currentRemaining = currentItem
    ? (state.remainingById[currentItem.id] ?? currentTarget)
    : 0;

  const finalizeRoutine = (startedAt: number) => {
    if (hasLoggedCompletionRef.current) return;
    hasLoggedCompletionRef.current = true;
    const durationMs = Math.max(1000, Date.now() - startedAt);
    onCompleteRoutine({
      dikrId: `reading-${category}`,
      dikrName: t(lang, getRoutineTitleKey(category)),
      date: Date.now(),
      durationMs,
      count: totalRecitations,
      mode: 'reading',
      target: totalRecitations,
    });
  };

  const handleTapCount = () => {
    if (!currentItem || state.completed || currentRemaining <= 0) return;

    clearAutoAdvance();
    const nextRemaining = currentRemaining - 1;
    const updatedRemainingById = {
      ...state.remainingById,
      [currentItem.id]: nextRemaining,
    };

    const allDone = items.every(item => (updatedRemainingById[item.id] ?? 0) === 0);

    if (nextRemaining > 0) {
      triggerVibration(25);
      setState(prev => ({
        ...prev,
        remainingById: updatedRemainingById,
      }));
      return;
    }

    // Reached 0 on current card -> soft feedback + automatic advance after ~400ms
    if (allDone) {
      isFinalizingRef.current = true;
    }
    triggerVibration([25, 45, 25]);
    setState(prev => ({
      ...prev,
      remainingById: updatedRemainingById,
    }));

    autoAdvanceTimerRef.current = window.setTimeout(() => {
      autoAdvanceTimerRef.current = null;
      if (allDone) {
        finalizeRoutine(startedAtRef.current);
        setState(prev => ({ ...prev, completed: true }));
      } else {
        setState(prev => {
          // Find next card after currentIndex with remaining > 0, else wrap around
          let nextIdx = prev.currentIndex;
          for (let offset = 1; offset <= items.length; offset++) {
            const candidate = (prev.currentIndex + offset) % items.length;
            if ((prev.remainingById[items[candidate].id] ?? 0) > 0) {
              nextIdx = candidate;
              break;
            }
          }
          return { ...prev, currentIndex: nextIdx };
        });
      }
    }, 400);
  };

  const handlePrev = () => {
    if (isFinalizingRef.current) return;
    clearAutoAdvance();
    setState(prev => ({
      ...prev,
      currentIndex: Math.max(0, prev.currentIndex - 1),
    }));
  };

  const handleNext = () => {
    if (isFinalizingRef.current) return;
    clearAutoAdvance();
    setState(prev => ({
      ...prev,
      currentIndex: Math.min(items.length - 1, prev.currentIndex + 1),
    }));
  };

  const handleResetCurrentCard = () => {
    if (!currentItem || isFinalizingRef.current) return;
    clearAutoAdvance();
    setState(prev => ({
      ...prev,
      remainingById: {
        ...prev.remainingById,
        [currentItem.id]: currentTarget,
      },
    }));
  };

  const currentFontIdx = FONT_SIZE_ORDER.indexOf(prefs.fontSize);
  const stepFontSize = (delta: -1 | 1) => {
    const nextIdx = Math.max(0, Math.min(FONT_SIZE_ORDER.length - 1, currentFontIdx + delta));
    onUpdatePrefs({ ...prefs, fontSize: FONT_SIZE_ORDER[nextIdx] });
  };

  if (state.completed) {
    return (
      <div
        className="flex flex-col items-center justify-center w-full max-w-md min-h-screen p-6 text-center animate-in fade-in zoom-in-95"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
          <CheckCircle2 size={46} className="text-emerald-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          {t(lang, 'routineCompletedTitle')}
        </h2>
        <p className="text-sm text-slate-400 mb-8 max-w-xs leading-relaxed">
          {t(lang, 'routineCompletedDesc', { count: totalRecitations })}
        </p>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          <button
            type="button"
            onClick={onViewJournal}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-blue-900/30"
          >
            {t(lang, 'viewInJournal')}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="w-full py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-sm transition-colors"
          >
            {t(lang, 'backToLibrary')}
          </button>
        </div>
      </div>
    );
  }

  const cardDoneRatio =
    currentTarget > 0 ? Math.min(1, (currentTarget - currentRemaining) / currentTarget) : 1;
  const ringCircumference = 2 * Math.PI * 42; // r=42
  const ringOffset = ringCircumference * (1 - cardDoneRatio);
  const overallProgressPercent =
    items.length > 0 ? Math.round((completedCardsCount / items.length) * 100) : 0;

  return (
    <div
      className="flex flex-col w-full max-w-md min-h-screen px-5 pt-4 pb-6"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 mb-3">
        <button
          type="button"
          onClick={onBack}
          className="p-2 -mx-2 text-slate-400 hover:text-white transition-colors"
          aria-label={t(lang, 'backBtn')}
        >
          <ArrowLeft size={22} className={lang === 'ar' ? 'rotate-180' : ''} />
        </button>

        <div className="flex flex-col items-center min-w-0 flex-1">
          <span className="text-sm font-semibold text-white truncate max-w-full">
            {t(lang, getRoutineTitleKey(category))}
          </span>
          <span className="text-xs text-slate-400" dir="ltr">
            {state.currentIndex + 1} / {items.length}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => stepFontSize(-1)}
            disabled={currentFontIdx <= 0}
            className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 disabled:opacity-40"
            aria-label="Decrease font size"
          >
            <Minus size={14} />
          </button>
          <button
            type="button"
            onClick={() => stepFontSize(1)}
            disabled={currentFontIdx >= FONT_SIZE_ORDER.length - 1}
            className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 disabled:opacity-40"
            aria-label="Increase font size"
          >
            <Plus size={14} />
          </button>
        </div>
      </header>

      {/* Overall Routine Progress Bar */}
      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-300"
          style={{ width: `${overallProgressPercent}%` }}
        />
      </div>

      {/* Quick Display Toggles (FR/EN only) */}
      {lang !== 'ar' && (
        <div className="flex items-center justify-center gap-2 mb-3">
          <button
            type="button"
            onClick={() =>
              onUpdatePrefs({ ...prefs, showTransliteration: !prefs.showTransliteration })
            }
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
              prefs.showTransliteration
                ? 'bg-blue-500/20 border-blue-500/40 text-blue-300'
                : 'bg-slate-800/70 border-slate-700 text-slate-400'
            }`}
          >
            {t(lang, 'showTransliteration')}
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdatePrefs({ ...prefs, showTranslation: !prefs.showTranslation })
            }
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
              prefs.showTranslation
                ? 'bg-blue-500/20 border-blue-500/40 text-blue-300'
                : 'bg-slate-800/70 border-slate-700 text-slate-400'
            }`}
          >
            {t(lang, 'showTranslation')}
          </button>
        </div>
      )}

      {/* Main Dhikr Card */}
      {currentItem && (
        <div className="flex-1 flex flex-col gap-3 min-h-0">
          <div className="flex-1 overflow-y-auto bg-slate-800/50 border border-slate-700/60 rounded-2xl p-5 flex flex-col gap-4 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-blue-200">{currentItem.title[lang]}</h2>
              <span className="shrink-0 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-900/70 text-slate-300 border border-slate-700">
                {t(lang, 'timesCount', { count: currentTarget })}
              </span>
            </div>

            <p
              dir="rtl"
              className={`${currentItem.isQuran ? 'font-quran' : 'font-arabic'} ${ARABIC_SIZE_CLASSES[prefs.fontSize]} text-slate-50 text-center my-auto py-2`}
            >
              {currentItem.arabic}
            </p>

            {lang !== 'ar' && prefs.showTransliteration && (
              <p className="text-xs text-blue-200/80 italic leading-relaxed text-center" dir="ltr">
                {currentItem.transliteration}
              </p>
            )}

            {lang !== 'ar' && prefs.showTranslation && (
              <p className="text-xs text-slate-300 leading-relaxed text-center">
                {currentItem.translation[lang]}
              </p>
            )}

            {/* Collapsible Source & Virtue */}
            <div className="pt-2 border-t border-slate-700/50">
              <button
                type="button"
                onClick={() => setVirtueOpen(v => !v)}
                className="w-full flex items-center justify-between text-xs text-slate-400 hover:text-slate-200 transition-colors"
              >
                <span className="flex items-center gap-1.5 font-medium">
                  <Sparkles size={13} className="text-emerald-400" />
                  {t(lang, 'showVirtue')}
                </span>
                {virtueOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {virtueOpen && (
                <div className="mt-2.5 flex flex-col gap-2 text-xs text-slate-300 leading-relaxed animate-in fade-in">
                  {currentItem.virtue && <p>{currentItem.virtue[lang]}</p>}
                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <BookOpen size={12} className="shrink-0" />
                    <span>{currentItem.source[lang]}</span>
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Tap Counter Area */}
          <div className="flex flex-col items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleTapCount}
              disabled={currentRemaining === 0}
              className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all active:scale-95 focus:outline-none ${
                currentRemaining === 0
                  ? 'bg-emerald-600/20 border border-emerald-500/40'
                  : 'bg-slate-800/80 hover:bg-slate-800 border border-slate-700 shadow-2xl shadow-blue-950/50'
              }`}
              aria-label={t(lang, 'tapToCount')}
            >
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="transparent"
                  stroke="#1e293b"
                  strokeWidth="5"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="transparent"
                  stroke={currentRemaining === 0 ? '#10b981' : '#3b82f6'}
                  strokeWidth="5"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  className="transition-all duration-200 ease-out"
                />
              </svg>

              <div className="flex flex-col items-center z-10">
                {currentRemaining === 0 ? (
                  <Check size={40} className="text-emerald-400 animate-in zoom-in-75" />
                ) : (
                  <>
                    <span className="text-4xl font-bold tabular-nums text-white leading-none">
                      {currentRemaining}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-1 font-medium">
                      {t(lang, 'tapToCount')}
                    </span>
                  </>
                )}
              </div>
            </button>

            {/* Bottom Controls: Prev / Reset / Next */}
            <div className="flex items-center justify-between w-full gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={state.currentIndex === 0}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-300 disabled:opacity-35 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
              >
                <ChevronLeft size={16} className={lang === 'ar' ? 'rotate-180' : ''} />
                <span>{t(lang, 'previousBtn')}</span>
              </button>

              <button
                type="button"
                onClick={handleResetCurrentCard}
                disabled={currentRemaining === currentTarget}
                className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-400 hover:text-white disabled:opacity-35 transition-colors"
                title={t(lang, 'resetCardBtn')}
                aria-label={t(lang, 'resetCardBtn')}
              >
                <RotateCcw size={16} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={state.currentIndex >= items.length - 1}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-300 disabled:opacity-35 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
              >
                <span>{t(lang, 'nextBtn')}</span>
                <ChevronRight size={16} className={lang === 'ar' ? 'rotate-180' : ''} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
