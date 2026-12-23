import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Play,
  Trash2,
} from 'lucide-react';
import type {
  DikrItem,
  HifdhProgress,
  HifdhQuality,
  Language,
} from '../types';
import { t, type TranslationKey } from '../i18n';
import { AUTHENTIC_ADHKARS } from '../data/adhkars';
import {
  advanceHifdhProgress,
  chunkSegmentsForCloze,
  createInitialHifdhProgress,
  generateClozeExercise,
  generateReorderExercise,
  resolveHifdhTarget,
} from '../utils/hifdh';
import { normalizeArabic, tokenizeArabicSegment } from '../utils/arabic';
import { triggerVibration } from '../utils/feedback';

interface Props {
  lang: Language;
  targetId: string;
  progress: HifdhProgress | undefined;
  dikrs: DikrItem[];
  onBack: () => void;
  onUpdateProgress: (progress: HifdhProgress) => void;
  onResetProgress: (targetId: string) => void;
  onPracticeRhythmically: (targetId: string, recommendedCount: number) => void;
}

function getStageLabelKey(level: number, subStep: number): TranslationKey {
  if (level <= 1) return 'hifdhLevel1';
  if (level === 2) return subStep === 0 ? 'hifdhLevel2a' : 'hifdhLevel2b';
  if (level === 3) return 'hifdhLevel3';
  if (level === 4) return 'hifdhLevel4';
  return 'hifdhLevel5';
}

export function HifdhPracticeScreen({
  lang,
  targetId,
  progress,
  dikrs,
  onBack,
  onUpdateProgress,
  onResetProgress,
  onPracticeRhythmically,
}: Props) {
  const target = useMemo(
    () => resolveHifdhTarget(targetId, lang, AUTHENTIC_ADHKARS, dikrs),
    [targetId, lang, dikrs]
  );

  const currentProgress = progress ?? createInitialHifdhProgress(targetId, 0);

  // Track a step-run key to cleanly reset local exercise state when moving to the next step
  const [stepResult, setStepResult] = useState<{
    previousLevel: number;
    updated: HifdhProgress;
  } | null>(null);
  const [exerciseSeed, setExerciseSeed] = useState(0);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  if (!target) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-800 text-white text-sm"
        >
          {t(lang, 'hifdhBackToDashboard')}
        </button>
      </div>
    );
  }

  const handleCompleteExercise = (outcome: { passed?: boolean; quality?: HifdhQuality }) => {
    const updated = advanceHifdhProgress(currentProgress, targetId, outcome);
    onUpdateProgress(updated);
    triggerVibration([25, 45, 25]);
    setStepResult({
      previousLevel: currentProgress.level,
      updated,
    });
  };

  const handleContinueNextStep = () => {
    setStepResult(null);
    setExerciseSeed(s => s + 1);
  };

  const formatReviewDate = (ts: number) =>
    new Intl.DateTimeFormat(lang, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(ts));

  // =========================================================================
  // STEP COMPLETION SCREEN
  // =========================================================================
  if (stepResult) {
    const { updated } = stepResult;
    const isMastered = updated.level === 5;
    const canContinueImmediately = updated.level <= 4 && updated.intervalDays === 0;
    const practiceCount = target.recommendedCount >= 10 ? Math.min(target.recommendedCount, 33) : 10;

    return (
      <div
        className="flex flex-col items-center justify-center w-full max-w-md min-h-screen p-6 text-center animate-in fade-in zoom-in-95"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div
          className={`w-20 h-20 rounded-full flex items-center justify-center mb-5 border ${
            isMastered
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]'
              : 'bg-purple-500/20 border-purple-500/40 text-purple-300 shadow-[0_0_30px_rgba(168,85,247,0.25)]'
          }`}
        >
          {isMastered ? <Sparkles size={40} /> : <CheckCircle2 size={44} />}
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          {isMastered ? t(lang, 'hifdhMasteredTitle') : t(lang, 'hifdhStepCompleteTitle')}
        </h2>
        <p className="text-sm text-slate-300 font-medium mb-1">{target.title}</p>
        <p className="text-xs text-slate-400 mb-6">
          {updated.intervalDays > 0
            ? t(lang, 'hifdhNextReview', { date: formatReviewDate(updated.nextReviewAt) })
            : `${t(lang, 'hifdhLevelLabel', { level: updated.level })} • ${t(
                lang,
                getStageLabelKey(updated.level, updated.subStep)
              )}`}
        </p>

        {/* 5-level gauge */}
        <div className="grid grid-cols-5 gap-2 w-full max-w-xs mb-8">
          {[1, 2, 3, 4, 5].map(lvl => (
            <div
              key={lvl}
              className={`h-2 rounded-full ${
                lvl <= updated.level
                  ? isMastered
                    ? 'bg-emerald-400'
                    : 'bg-purple-400'
                  : 'bg-slate-800'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          {canContinueImmediately && (
            <button
              type="button"
              onClick={handleContinueNextStep}
              className="w-full py-3.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-purple-900/30"
            >
              {t(lang, 'hifdhNextStepBtn')}
            </button>
          )}

          <button
            type="button"
            onClick={() => onPracticeRhythmically(targetId, practiceCount)}
            className="w-full py-3.5 px-4 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-200 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
          >
            <Play size={16} fill="currentColor" />
            <span>{t(lang, 'hifdhPracticeCountBtn', { count: practiceCount })}</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-medium transition-colors"
          >
            {t(lang, 'hifdhBackToDashboard')}
          </button>
        </div>
      </div>
    );
  }

  const stageKey = `${currentProgress.level}-${currentProgress.subStep}-${exerciseSeed}`;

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
          <span className="text-xs font-semibold text-purple-300">
            {t(lang, 'hifdhLevelLabel', { level: currentProgress.level })} •{' '}
            {t(lang, getStageLabelKey(currentProgress.level, currentProgress.subStep))}
          </span>
          <h1 className="text-sm font-semibold text-white truncate max-w-full mt-0.5">
            {target.title}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowResetConfirm(true)}
          className="p-2 text-slate-500 hover:text-red-400 transition-colors"
          title={t(lang, 'hifdhResetProgress')}
          aria-label={t(lang, 'hifdhResetProgress')}
        >
          <Trash2 size={18} />
        </button>
      </header>

      {/* Level progress dots */}
      <div className="grid grid-cols-5 gap-1.5 mb-5">
        {[1, 2, 3, 4, 5].map(lvl => (
          <div
            key={lvl}
            className={`h-1.5 rounded-full ${
              lvl < currentProgress.level
                ? 'bg-emerald-400'
                : lvl === currentProgress.level
                  ? 'bg-purple-400'
                  : 'bg-slate-800'
            }`}
          />
        ))}
      </div>

      {/* Level-specific Exercise */}
      <div className="flex-1 flex flex-col">
        {currentProgress.level <= 1 && (
          <Level1Discovery
            key={stageKey}
            lang={lang}
            target={target}
            onComplete={() => handleCompleteExercise({ passed: true })}
          />
        )}

        {currentProgress.level === 2 && (
          <Level2Cloze
            key={stageKey}
            lang={lang}
            target={target}
            difficulty={currentProgress.subStep === 0 ? 'easy' : 'medium'}
            onComplete={() => handleCompleteExercise({ passed: true })}
          />
        )}

        {currentProgress.level === 3 && (
          <Level3Reorder
            key={stageKey}
            lang={lang}
            target={target}
            onComplete={() => handleCompleteExercise({ passed: true })}
          />
        )}

        {currentProgress.level >= 4 && (
          <Level4BlindRecall
            key={stageKey}
            lang={lang}
            target={target}
            onEvaluate={quality => handleCompleteExercise({ quality })}
          />
        )}
      </div>

      {/* Reset confirmation modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-800 border border-slate-700 w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-5 text-center flex flex-col gap-2">
              <h3 className="text-base font-semibold text-white">
                {t(lang, 'hifdhResetProgress')}
              </h3>
              <p className="text-xs text-slate-400">{t(lang, 'hifdhResetConfirm')}</p>
            </div>
            <div className="flex border-t border-slate-700">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className={`flex-1 py-3.5 text-sm text-slate-400 hover:bg-slate-700/50 ${
                  lang === 'ar' ? 'border-l' : 'border-r'
                } border-slate-700`}
              >
                {t(lang, 'cancelBtn')}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress(targetId);
                  setShowResetConfirm(false);
                  setExerciseSeed(s => s + 1);
                }}
                className="flex-1 py-3.5 text-sm font-semibold text-red-400 hover:bg-slate-700/50"
              >
                {t(lang, 'confirmBtn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// LEVEL 1: DISCOVERY & MEANING (Segmented walkthrough + 3 full guided readings)
// =============================================================================
function Level1Discovery({
  lang,
  target,
  onComplete,
}: {
  lang: Language;
  target: NonNullable<ReturnType<typeof resolveHifdhTarget>>;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<'segments' | 'full'>(
    target.segments.length > 1 ? 'segments' : 'full'
  );
  const [segIndex, setSegIndex] = useState(0);
  const [readCount, setReadCount] = useState(0);

  const fontClass = target.isQuran ? 'font-quran' : 'font-arabic';

  if (phase === 'segments') {
    const seg = target.segments[segIndex];
    const isLast = segIndex >= target.segments.length - 1;

    return (
      <div className="flex-1 flex flex-col justify-between gap-5">
        <div className="flex flex-col gap-3 flex-1 justify-center">
          <div className="text-center text-xs font-medium text-slate-400">
            {t(lang, 'hifdhDiscoverStep', {
              current: segIndex + 1,
              total: target.segments.length,
            })}
          </div>

          <div className="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-6 text-center flex flex-col gap-4 shadow-xl">
            <p dir="rtl" className={`${fontClass} text-3xl text-white leading-loose`}>
              {seg.ar}
            </p>
            {lang !== 'ar' && seg.translit && (
              <p className="text-xs text-blue-300/85 italic" dir="ltr">
                {seg.translit}
              </p>
            )}
            {lang !== 'ar' && seg[lang] && (
              <p className="text-sm text-slate-300 leading-relaxed">{seg[lang]}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={segIndex === 0}
            onClick={() => setSegIndex(i => Math.max(0, i - 1))}
            className="flex-1 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 disabled:opacity-35 text-sm font-medium flex items-center justify-center gap-1"
          >
            <ChevronLeft size={16} className={lang === 'ar' ? 'rotate-180' : ''} />
            <span>{t(lang, 'previousBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              triggerVibration(20);
              if (isLast) {
                setPhase('full');
              } else {
                setSegIndex(i => i + 1);
              }
            }}
            className="flex-1 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold flex items-center justify-center gap-1 shadow-lg shadow-purple-900/25"
          >
            <span>{t(lang, 'nextBtn')}</span>
            <ChevronRight size={16} className={lang === 'ar' ? 'rotate-180' : ''} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-between gap-5">
      <div className="flex flex-col gap-4 flex-1 justify-center">
        <p className="text-center text-xs font-medium text-purple-200">
          {t(lang, 'hifdhReadFullTitle')}
        </p>

        <div className="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-6 text-center flex flex-col gap-4 max-h-[55vh] overflow-y-auto shadow-xl">
          <p dir="rtl" className={`${fontClass} text-2xl text-white leading-loose`}>
            {target.arabic}
          </p>
          {lang !== 'ar' && target.authenticDikr && (
            <p className="text-xs text-slate-300 leading-relaxed">
              {target.authenticDikr.translation[lang]}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map(n => (
            <div
              key={n}
              className={`h-1.5 rounded-full transition-colors ${
                readCount >= n ? 'bg-emerald-400' : 'bg-slate-800'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            triggerVibration(25);
            const next = readCount + 1;
            setReadCount(next);
            if (next >= 3) {
              onComplete();
            }
          }}
          className="w-full py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white font-semibold text-sm transition-all shadow-lg shadow-purple-900/30"
        >
          {t(lang, 'hifdhIHaveRead', { count: readCount })}
        </button>
      </div>
    </div>
  );
}

// =============================================================================
// LEVEL 2: FILL IN THE BLANKS (2a Easy 30% / 2b Medium 60%)
// =============================================================================
function Level2Cloze({
  lang,
  target,
  difficulty,
  onComplete,
}: {
  lang: Language;
  target: NonNullable<ReturnType<typeof resolveHifdhTarget>>;
  difficulty: 'easy' | 'medium';
  onComplete: () => void;
}) {
  const chunks = useMemo(() => chunkSegmentsForCloze(target.segments), [target.segments]);
  const [chunkIndex, setChunkIndex] = useState(0);

  const activeSegments = useMemo(
    () => chunks[chunkIndex] ?? chunks[0] ?? [],
    [chunks, chunkIndex]
  );

  const exercise = useMemo(
    () => generateClozeExercise(activeSegments, difficulty),
    [activeSegments, difficulty]
  );

  // Maps blankIndex -> chosen ClozeChoice.id
  const [filledByBlank, setFilledByBlank] = useState<Record<number, string>>({});
  const [wrongChoiceId, setWrongChoiceId] = useState<string | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const wrongTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current);
      }
    };
  }, []);

  const nextBlankIndex = exercise.blanks.findIndex(b => filledByBlank[b.blankIndex] === undefined);
  const usedChoiceIds = new Set(Object.values(filledByBlank));
  const choiceById = useMemo(
    () => new Map(exercise.choices.map(c => [c.id, c])),
    [exercise.choices]
  );

  const handleSelectChoice = (choiceId: string) => {
    if (nextBlankIndex < 0 || usedChoiceIds.has(choiceId)) return;
    const choice = choiceById.get(choiceId);
    const targetBlank = exercise.blanks[nextBlankIndex];
    if (!choice || !targetBlank) return;

    if (normalizeArabic(choice.text) === normalizeArabic(targetBlank.expected)) {
      triggerVibration(20);
      setWrongChoiceId(null);
      const updated = { ...filledByBlank, [targetBlank.blankIndex]: choiceId };
      setFilledByBlank(updated);

      if (Object.keys(updated).length >= exercise.blanks.length) {
        if (advanceTimerRef.current !== null) {
          window.clearTimeout(advanceTimerRef.current);
        }
        advanceTimerRef.current = window.setTimeout(() => {
          advanceTimerRef.current = null;
          if (chunkIndex < chunks.length - 1) {
            setChunkIndex(prev => prev + 1);
            setFilledByBlank({});
            setWrongChoiceId(null);
          } else {
            onComplete();
          }
        }, 300);
      }
    } else {
      triggerVibration([30, 30, 30]);
      setWrongChoiceId(choiceId);
      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current);
      }
      wrongTimerRef.current = window.setTimeout(() => {
        wrongTimerRef.current = null;
        setWrongChoiceId(null);
      }, 500);
    }
  };

  const fontClass = target.isQuran ? 'font-quran' : 'font-arabic';

  return (
    <div className="flex-1 flex flex-col justify-between gap-4 min-h-0">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <p className="text-center text-xs text-slate-400">
            {t(lang, 'hifdhClozeInstruction')}
          </p>
          {chunks.length >= 2 && (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/35">
              {t(lang, 'hifdhClozePart', { current: chunkIndex + 1, total: chunks.length })}
            </span>
          )}
        </div>

        {/* Arabic text with interactive blanks */}
        <div
          dir="rtl"
          className={`bg-slate-800/60 border border-slate-700/70 rounded-2xl p-5 flex flex-wrap gap-x-2 gap-y-3 items-center justify-center max-h-[42vh] overflow-y-auto ${fontClass} text-2xl leading-loose`}
        >
          {exercise.tokens.map(token => {
            if (!token.isBlank || token.blankIndex === undefined) {
              return (
                <span key={token.index} className="text-slate-100">
                  {token.text}
                </span>
              );
            }
            const filledId = filledByBlank[token.blankIndex];
            const isActive = token.blankIndex === nextBlankIndex;

            if (filledId) {
              return (
                <span
                  key={token.index}
                  className="px-2.5 py-0.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 animate-in zoom-in-95"
                >
                  {token.text}
                </span>
              );
            }

            return (
              <span
                key={token.index}
                className={`inline-block min-w-[64px] h-10 px-3 rounded-xl border-2 border-dashed transition-colors ${
                  isActive
                    ? 'border-purple-400 bg-purple-500/15 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                    : 'border-slate-600 bg-slate-900/40'
                }`}
                aria-label="blank"
              />
            );
          })}
        </div>
      </div>

      {/* Choice Chips Bank */}
      <div className="flex flex-col gap-3">
        <div dir="rtl" className="flex flex-wrap gap-2 justify-center max-h-[32vh] overflow-y-auto py-1">
          {exercise.choices.map(choice => {
            const used = usedChoiceIds.has(choice.id);
            const isWrong = wrongChoiceId === choice.id;
            return (
              <button
                key={choice.id}
                type="button"
                disabled={used}
                onClick={() => handleSelectChoice(choice.id)}
                className={`${fontClass} text-xl px-4 py-2 rounded-xl border transition-all active:scale-95 ${
                  used
                    ? 'opacity-25 bg-slate-800/40 border-slate-700/40 text-slate-500 cursor-default'
                    : isWrong
                      ? 'bg-red-500/25 border-red-400 text-red-200'
                      : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-white shadow'
                }`}
              >
                {choice.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// LEVEL 3: RECONSTRUCTION (Tap to assemble segments or words in order)
// =============================================================================
function Level3Reorder({
  lang,
  target,
  onComplete,
}: {
  lang: Language;
  target: NonNullable<ReturnType<typeof resolveHifdhTarget>>;
  onComplete: () => void;
}) {
  const exercise = useMemo(
    () => generateReorderExercise(target.segments),
    [target.segments]
  );

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [hintItemId, setHintItemId] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);

  const itemById = useMemo(
    () => new Map(exercise.items.map(item => [item.id, item])),
    [exercise.items]
  );

  const handleTapPoolItem = (id: string) => {
    if (selectedIds.includes(id)) return;
    triggerVibration(20);
    setHintItemId(null);
    setShowError(false);
    setSelectedIds(prev => [...prev, id]);
  };

  const handleRemoveSelected = (id: string) => {
    setShowError(false);
    setSelectedIds(prev => prev.filter(x => x !== id));
  };

  const handleHint = () => {
    const nextPos = selectedIds.length;
    if (nextPos >= exercise.expectedOrder.length) return;
    const expectedText = exercise.expectedOrder[nextPos];
    const match = exercise.items.find(
      item =>
        !selectedIds.includes(item.id) &&
        normalizeArabic(item.text) === normalizeArabic(expectedText)
    );
    if (match) {
      setHintItemId(match.id);
    }
  };

  const handleCheck = () => {
    const builtTexts = selectedIds.map(id => itemById.get(id)?.text ?? '');
    const isCorrect =
      builtTexts.length === exercise.expectedOrder.length &&
      builtTexts.every(
        (txt, idx) => normalizeArabic(txt) === normalizeArabic(exercise.expectedOrder[idx])
      );

    if (isCorrect) {
      onComplete();
    } else {
      triggerVibration([35, 35, 35]);
      setShowError(true);
    }
  };

  const fontClass = target.isQuran ? 'font-quran' : 'font-arabic';
  const allPlaced = selectedIds.length === exercise.items.length;

  return (
    <div className="flex-1 flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-3">
        <p className="text-center text-xs text-slate-400">
          {t(lang, 'hifdhReorderInstruction')}
        </p>

        {/* Answer Tray */}
        <div
          dir="rtl"
          className={`min-h-[120px] max-h-[34vh] overflow-y-auto bg-slate-800/50 border-2 rounded-2xl p-3.5 flex flex-wrap gap-2 items-start content-start ${
            showError ? 'border-red-500/60' : 'border-slate-700/70'
          }`}
        >
          {selectedIds.map(id => {
            const item = itemById.get(id);
            if (!item) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleRemoveSelected(id)}
                className={`${fontClass} text-lg px-3 py-1.5 rounded-xl bg-purple-600/25 border border-purple-400/50 text-purple-100 text-right leading-relaxed hover:bg-purple-600/35 transition-colors`}
              >
                {item.text}
              </button>
            );
          })}
        </div>

        {showError && (
          <p className="text-center text-xs text-amber-300 font-medium animate-in fade-in">
            {t(lang, 'hifdhTryAgain')}
          </p>
        )}
      </div>

      {/* Shuffled Pool */}
      <div className="flex flex-col gap-3">
        <div dir="rtl" className="flex flex-wrap gap-2 justify-center max-h-[34vh] overflow-y-auto py-1">
          {exercise.items.map(item => {
            const placed = selectedIds.includes(item.id);
            const hinted = hintItemId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={placed}
                onClick={() => handleTapPoolItem(item.id)}
                className={`${fontClass} text-lg px-3.5 py-2 rounded-xl border text-right leading-relaxed transition-all active:scale-95 ${
                  placed
                    ? 'opacity-25 bg-slate-800/30 border-slate-700/40 text-slate-500'
                    : hinted
                      ? 'bg-amber-500/25 border-amber-400 text-amber-100 ring-2 ring-amber-400/40'
                      : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-white'
                }`}
              >
                {item.text}
              </button>
            );
          })}
        </div>

        {/* Action Row */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            disabled={allPlaced}
            className="px-3.5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 disabled:opacity-35 text-xs font-semibold flex items-center gap-1.5"
          >
            <Lightbulb size={15} />
            <span>{t(lang, 'hifdhHintBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedIds([]);
              setShowError(false);
              setHintItemId(null);
            }}
            disabled={selectedIds.length === 0}
            className="px-3.5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 disabled:opacity-35 text-xs font-semibold flex items-center gap-1.5"
          >
            <RotateCcw size={14} />
            <span>{t(lang, 'hifdhClearBtn')}</span>
          </button>

          <button
            type="button"
            disabled={!allPlaced}
            onClick={handleCheck}
            className="flex-1 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-sm font-semibold transition-colors shadow-lg shadow-purple-900/25"
          >
            {t(lang, 'hifdhCheckBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// LEVEL 4 & 5: BLIND RECALL & SRS SELF-EVALUATION
// =============================================================================
function Level4BlindRecall({
  lang,
  target,
  onEvaluate,
}: {
  lang: Language;
  target: NonNullable<ReturnType<typeof resolveHifdhTarget>>;
  onEvaluate: (quality: HifdhQuality) => void;
}) {
  const [showMeaningHint, setShowMeaningHint] = useState(false);
  const [showFirstWordHint, setShowFirstWordHint] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);

  const totalSegments = target.segments.length;
  const isFullyRevealed = revealedCount >= totalSegments;
  const firstWord = tokenizeArabicSegment(target.arabic)[0] ?? '';
  const fontClass = target.isQuran ? 'font-quran' : 'font-arabic';

  return (
    <div className="flex-1 flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-3 flex-1">
        <p className="text-center text-xs text-slate-400">
          {t(lang, 'hifdhRecallInstruction')}
        </p>

        {/* Optional Hint Pills */}
        {!isFullyRevealed && (
          <div className="flex items-center justify-center gap-2">
            {lang !== 'ar' && target.authenticDikr && (
              <button
                type="button"
                onClick={() => setShowMeaningHint(v => !v)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-1.5 transition-colors ${
                  showMeaningHint
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-200'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                <Lightbulb size={13} />
                <span>{t(lang, 'hifdhHintMeaning')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowFirstWordHint(v => !v)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-1.5 transition-colors ${
                showFirstWordHint
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-200'
                  : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              <Lightbulb size={13} />
              <span>{t(lang, 'hifdhHintFirstWord')}</span>
            </button>
          </div>
        )}

        {/* Recall Box */}
        <div className="flex-1 bg-slate-800/50 border border-slate-700/70 rounded-2xl p-5 flex flex-col gap-4 justify-center items-center text-center overflow-y-auto max-h-[50vh]">
          {showMeaningHint && lang !== 'ar' && target.authenticDikr && !isFullyRevealed && (
            <p className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-700/50 leading-relaxed">
              {target.authenticDikr.translation[lang]}
            </p>
          )}

          {showFirstWordHint && !isFullyRevealed && revealedCount === 0 && (
            <p dir="rtl" className={`${fontClass} text-2xl text-amber-300`}>
              {firstWord} ...
            </p>
          )}

          {revealedCount === 0 ? (
            <div className="text-slate-500 flex flex-col items-center gap-2 py-6">
              <Eye size={28} />
              <span className="text-xs">{target.title}</span>
            </div>
          ) : (
            <div dir="rtl" className={`${fontClass} text-2xl text-white leading-loose space-y-2`}>
              {target.segments.slice(0, revealedCount).map((seg, idx) => (
                <span key={idx} className="inline animate-in fade-in">
                  {seg.ar}{' '}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reveal Controls OR Honest Self-Evaluation */}
      {!isFullyRevealed ? (
        <div className="flex gap-2.5">
          {totalSegments > 1 && (
            <button
              type="button"
              onClick={() => setRevealedCount(c => Math.min(totalSegments, c + 1))}
              className="flex-1 py-3.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              {t(lang, 'hifdhRevealSegment')} ({revealedCount}/{totalSegments})
            </button>
          )}
          <button
            type="button"
            onClick={() => setRevealedCount(totalSegments)}
            className="flex-1 py-3.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors shadow-lg shadow-purple-900/25"
          >
            {t(lang, 'hifdhRevealAll')}
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5 animate-in fade-in">
          <p className="text-center text-xs font-medium text-slate-300">
            {t(lang, 'hifdhSelfEvalPrompt')}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onEvaluate('hard')}
              className="py-3.5 px-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/35 text-red-200 text-xs font-semibold transition-colors"
            >
              {t(lang, 'hifdhQualityHard')}
            </button>
            <button
              type="button"
              onClick={() => onEvaluate('hesitant')}
              className="py-3.5 px-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-200 text-xs font-semibold transition-colors"
            >
              {t(lang, 'hifdhQualityHesitant')}
            </button>
            <button
              type="button"
              onClick={() => onEvaluate('fluent')}
              className="py-3.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors shadow-lg shadow-emerald-900/30"
            >
              {t(lang, 'hifdhQualityFluent')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
