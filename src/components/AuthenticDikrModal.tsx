import {
  X,
  Plus,
  Check,
  Brain,
  BookOpen,
  Sparkles,
  Flag,
  Minus,
} from 'lucide-react';
import type {
  AdhkarCategory,
  AuthenticDikr,
  HifdhProgress,
  Language,
  ReadingPrefs,
} from '../types';
import { t } from '../i18n';
import { getAdhkarCountForCategory } from '../data/adhkars';

interface Props {
  dikr: AuthenticDikr | null;
  category?: AdhkarCategory;
  lang: Language;
  isAdded: boolean;
  hifdhProgress?: HifdhProgress;
  prefs: ReadingPrefs;
  onUpdatePrefs: (prefs: ReadingPrefs) => void;
  onClose: () => void;
  onAddToMyDikrs: (dikr: AuthenticDikr) => void;
  onStartHifdh: (targetId: string) => void;
}

const FONT_SIZE_ORDER: readonly ReadingPrefs['fontSize'][] = ['sm', 'md', 'lg', 'xl'];

const ARABIC_SIZE_CLASSES: Record<ReadingPrefs['fontSize'], string> = {
  sm: 'text-xl',
  md: 'text-2xl',
  lg: 'text-3xl',
  xl: 'text-4xl',
};

export function AuthenticDikrModal({
  dikr,
  category,
  lang,
  isAdded,
  hifdhProgress,
  prefs,
  onUpdatePrefs,
  onClose,
  onAddToMyDikrs,
  onStartHifdh,
}: Props) {
  if (!dikr) return null;

  const count = getAdhkarCountForCategory(dikr, category);
  const currentFontIdx = FONT_SIZE_ORDER.indexOf(prefs.fontSize);

  const stepFontSize = (delta: -1 | 1) => {
    const nextIdx = Math.max(0, Math.min(FONT_SIZE_ORDER.length - 1, currentFontIdx + delta));
    onUpdatePrefs({ ...prefs, fontSize: FONT_SIZE_ORDER[nextIdx] });
  };

  const authBadgeStyle =
    dikr.authenticity === 'quran'
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
      : dikr.authenticity === 'sahih'
        ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
        : 'bg-amber-500/15 text-amber-300 border-amber-500/30';

  const authLabel =
    dikr.authenticity === 'quran'
      ? t(lang, 'authQuran')
      : dikr.authenticity === 'sahih'
        ? t(lang, 'authSahih')
        : t(lang, 'authHasan');

  const handleReportError = () => {
    const subject = encodeURIComponent(t(lang, 'reportTextErrorSubject', { id: dikr.id }));
    const body = encodeURIComponent(t(lang, 'reportTextErrorBody', { id: dikr.id }));
    window.location.href = `mailto:support@dikr.app?subject=${subject}&body=${body}`;
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/85 backdrop-blur-sm animate-in fade-in">
      <div
        className="bg-slate-900 border border-slate-700/80 w-full max-w-md max-h-[92vh] rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 p-4 border-b border-slate-800 bg-slate-900/95">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${authBadgeStyle}`}>
                {authLabel}
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {t(lang, 'timesCount', { count })}
              </span>
              {hifdhProgress && hifdhProgress.level > 0 && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {t(lang, 'hifdhLevelLabel', { level: hifdhProgress.level })}
                </span>
              )}
            </div>
            <h3 className="text-base font-semibold text-white leading-snug">
              {dikr.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors shrink-0"
            aria-label={t(lang, 'close')}
          >
            <X size={20} />
          </button>
        </div>

        {/* Display Controls */}
        <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-800/40 border-b border-slate-800/80">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepFontSize(-1)}
              disabled={currentFontIdx <= 0}
              className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white disabled:opacity-40 text-xs font-semibold flex items-center gap-0.5"
              aria-label="Decrease font size"
            >
              <Minus size={12} />A
            </button>
            <button
              type="button"
              onClick={() => stepFontSize(1)}
              disabled={currentFontIdx >= FONT_SIZE_ORDER.length - 1}
              className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white disabled:opacity-40 text-xs font-semibold flex items-center gap-0.5"
              aria-label="Increase font size"
            >
              <Plus size={12} />A
            </button>
          </div>

          {lang !== 'ar' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({ ...prefs, showTransliteration: !prefs.showTransliteration })
                }
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                  prefs.showTransliteration
                    ? 'bg-blue-500/20 border-blue-500/40 text-blue-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                {t(lang, 'showTransliteration')}
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({ ...prefs, showTranslation: !prefs.showTranslation })
                }
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                  prefs.showTranslation
                    ? 'bg-blue-500/20 border-blue-500/40 text-blue-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                {t(lang, 'showTranslation')}
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 flex-1 flex flex-col gap-5">
          {/* Arabic Text */}
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-5 text-center">
            <p
              dir="rtl"
              className={`${dikr.isQuran ? 'font-quran' : 'font-arabic'} ${ARABIC_SIZE_CLASSES[prefs.fontSize]} text-slate-50 select-text`}
            >
              {dikr.arabic}
            </p>
          </div>

          {/* Transliteration */}
          {lang !== 'ar' && prefs.showTransliteration && (
            <div className="text-sm text-blue-200/85 italic leading-relaxed px-1" dir="ltr">
              {dikr.transliteration}
            </div>
          )}

          {/* Translation */}
          {lang !== 'ar' && prefs.showTranslation && (
            <div className="text-sm text-slate-300 leading-relaxed px-1">
              {dikr.translation[lang]}
            </div>
          )}

          {/* Virtue & Source */}
          <div className="flex flex-col gap-3">
            {dikr.virtue && (
              <div className="bg-emerald-950/35 border border-emerald-500/20 rounded-xl p-3.5 flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <Sparkles size={14} />
                  <span>{t(lang, 'virtueLabel')}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{dikr.virtue[lang]}</p>
              </div>
            )}

            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3 flex items-start gap-2">
              <BookOpen size={14} className="text-slate-400 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                  {t(lang, 'sourceLabel')}
                </span>
                <span className="text-xs text-slate-300">{dikr.source[lang]}</span>
              </div>
            </div>
          </div>

          {/* Discreet report error link */}
          <button
            type="button"
            onClick={handleReportError}
            className="self-center text-[11px] text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5 py-1"
          >
            <Flag size={12} />
            <span>{t(lang, 'reportTextError')}</span>
          </button>
        </div>

        {/* Sticky Actions Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/95 flex gap-2.5 pb-safe">
          {isAdded ? (
            <div className="flex-1 py-3 px-3 rounded-xl bg-emerald-900/30 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5">
              <Check size={16} />
              <span>{t(lang, 'alreadyAddedBadge')}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAddToMyDikrs(dikr)}
              className="flex-1 py-3 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-blue-900/20"
            >
              <Plus size={16} />
              <span>{t(lang, 'addToMyDikrs')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onStartHifdh(dikr.id);
            }}
            className="flex-1 py-3 px-3 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
          >
            <Brain size={16} />
            <span>
              {hifdhProgress && hifdhProgress.level > 0
                ? t(lang, 'continueHifdh')
                : t(lang, 'memorizeHifdh')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
