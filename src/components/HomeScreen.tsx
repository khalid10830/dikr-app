import { useState, useEffect } from 'react';
import {
  Target,
  Infinity as InfinityIcon,
  Ruler,
  History,
  Plus,
  Trash2,
  Globe,
  Edit3,
  X,
  Download,
  Share2,
  Github,
  Settings as SettingsIcon,
  BookOpen,
  Brain,
} from 'lucide-react';
import type {
  AuthenticDikr,
  DikrItem,
  DikrSession,
  HifdhProgressMap,
  Language,
  ReadingPrefs,
  SessionMode,
} from '../types';
import { t, dikrTemplates } from '../i18n';
import { getStatsByFilter, formatTime } from '../utils/stats';
import { findAuthenticDikrById } from '../data/adhkars';
import { AuthenticDikrModal } from './AuthenticDikrModal';
import { usePWA } from '../hooks/usePWA';
import { useDetectInstall } from '../hooks/useDetectInstall';

interface Props {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  history: DikrSession[];
  dikrs: DikrItem[];
  hifdhProgress: HifdhProgressMap;
  readingPrefs: ReadingPrefs;
  onUpdateReadingPrefs: (prefs: ReadingPrefs) => void;
  showBackupReminder: boolean;
  onOpenSettings: () => void;
  onOpenLibrary: () => void;
  onAddDikr: (name: string) => void;
  onAddAuthenticDikr: (dikr: AuthenticDikr) => void;
  onDeleteDikr: (id: string) => void;
  onEditDikr: (id: string, newName: string) => void;
  onStartSession: (dikrId: string, mode: SessionMode, target?: number) => void;
  onStartHifdh: (targetId: string) => void;
  onViewHistory: (dikrId?: string) => void;
}

export function HomeScreen({
  lang,
  onChangeLang,
  history,
  dikrs,
  hifdhProgress,
  readingPrefs,
  onUpdateReadingPrefs,
  showBackupReminder,
  onOpenSettings,
  onOpenLibrary,
  onAddDikr,
  onAddAuthenticDikr,
  onDeleteDikr,
  onEditDikr,
  onStartSession,
  onStartHifdh,
  onViewHistory,
}: Props) {
  const [isAdding, setIsAdding] = useState(false);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [newName, setNewName] = useState('');
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);
  const [inspectingDikr, setInspectingDikr] = useState<AuthenticDikr | null>(null);
  const { isStandalone } = usePWA();
  const { environment } = useDetectInstall();

  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    type: 'prompt' | 'confirm';
    title: string;
    message?: string;
    estimatedTimeMs?: number;
    onConfirm: (val?: string) => void;
  }>({ isOpen: false, type: 'confirm', title: '', onConfirm: () => {} });
  const [modalInput, setModalInput] = useState('');

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      if (environment === 'ios-inapp') {
        alert(t(lang, 'installPromptInApp'));
      } else if (environment === 'ios-safari') {
        alert(t(lang, 'installIOSInstruction'));
      } else if (environment === 'android') {
        alert(t(lang, 'installAndroidInstruction'));
      } else {
        alert(t(lang, 'installDesktopInstruction'));
      }
      return;
    }
    const promptEvent = deferredPrompt as Event & {
      prompt: () => void;
      userChoice: Promise<{ outcome: string }>;
    };
    promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim()) {
      onAddDikr(newName.trim());
      setNewName('');
      setShowCustomInput(false);
      setIsAdding(false);
    }
  };

  const handleAddTemplate = (text: string) => {
    onAddDikr(text);
    setIsAdding(false);
  };

  const handlePromptTarget = (dikrId: string) => {
    const dikr = dikrs.find(d => d.id === dikrId);

    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    const defaultTarget = dikr?.recommendedCount ?? 100;
    setModalInput(String(defaultTarget));
    setModalConfig({
      isOpen: true,
      type: 'prompt',
      title: t(lang, 'targetMode'),
      message: t(lang, 'targetPrompt'),
      estimatedTimeMs: dikr?.durationMs || undefined,
      onConfirm: val => {
        const num = parseInt(val || '', 10);
        if (!isNaN(num) && num > 0) {
          onStartSession(dikrId, 'target', num);
        }
      },
    });
  };

  const toggleLang = () => {
    if (lang === 'fr') onChangeLang('en');
    else if (lang === 'en') onChangeLang('ar');
    else onChangeLang('fr');
  };

  const handleShare = async () => {
    const shareData = {
      title: t(lang, 'shareTitle'),
      text: t(lang, 'shareDesc'),
      url: `${window.location.origin}/?ref=app`,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        alert(t(lang, 'linkCopied'));
      }
    } catch (err) {
      console.log('Share error:', err);
    }
  };

  const globalStats = getStatsByFilter(history, 'all');
  const todayStats = getStatsByFilter(history, 'today');
  const templates = dikrTemplates[lang] || dikrTemplates['fr'];

  return (
    <div className="flex flex-col w-full max-w-md p-6 pb-28 min-h-screen relative">
      {/* Header Controls (Fixed top) */}
      <div className="absolute top-6 left-6 z-10 animate-in fade-in">
        <button
          onClick={onOpenSettings}
          className="relative p-2 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-colors shadow-lg"
          title={t(lang, 'settingsTitle')}
        >
          <SettingsIcon size={20} />
          {showBackupReminder && (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-slate-900" />
          )}
        </button>
      </div>

      <div className="absolute top-6 right-6 z-10 animate-in fade-in flex items-center gap-2">
        <button
          onClick={toggleLang}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors text-xs font-semibold uppercase shadow-lg"
        >
          <Globe size={14} />
          {lang}
        </button>
      </div>

      <header className="mt-8 mb-8 text-center animate-in fade-in">
        <img
          src="/icon.png"
          alt="Dikr icon"
          className="w-20 h-20 mx-auto mb-4 rounded-full shadow-xl shadow-blue-900/20 border border-slate-700/50 object-cover"
        />
        <h1
          className="text-4xl font-normal leading-relaxed text-blue-50 mb-6 font-quran drop-shadow-md"
          dir="rtl"
        >
          {t(lang, 'appTitle')}
        </h1>

        <div
          onClick={() => onViewHistory()}
          className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5 mb-6 cursor-pointer hover:bg-slate-800 transition-colors flex flex-col shadow-lg backdrop-blur-sm relative overflow-hidden"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="flex items-center justify-between w-full relative z-10 gap-2">
            <div className="flex flex-col items-center flex-1">
              <span className="text-xs font-medium text-slate-400">{t(lang, 'today')}</span>
              <span className="text-xl font-bold text-blue-400 mt-0.5">{todayStats.count}</span>
            </div>

            <div className="flex flex-col items-center flex-1">
              <span className="text-xs font-medium text-slate-400">
                {t(lang, 'targetsReached')}
              </span>
              <span className="text-xl font-bold text-emerald-400 mt-0.5 flex items-center justify-center">
                <Target size={14} className="mr-1" />
                {globalStats.targetsReached}
              </span>
            </div>

            <div className="flex flex-col items-center flex-1">
              <span className="text-xs font-medium text-slate-400">{t(lang, 'timeSpent')}</span>
              <span className="text-xl font-bold text-amber-400 mt-0.5" dir="ltr">
                {formatTime(globalStats.timeMs, lang)}
              </span>
            </div>

            <div className="pl-2 border-l border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors">
              <div className="w-10 h-10 rounded-full bg-slate-700/50 flex flex-col items-center justify-center">
                <History size={18} />
                <span className="text-[9px] mt-0.5" style={{ lineHeight: '1' }}>
                  {t(lang, 'navJournal')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        className="flex items-center justify-between mb-4 animate-in fade-in"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <h2 className="text-lg font-semibold text-slate-200">
          {t(lang, 'myDikrs')}{' '}
          <span className="text-slate-500 ms-2 text-sm font-normal">({dikrs.length})</span>
        </h2>
        <button
          onClick={() => setIsAdding(true)}
          className="p-2 rounded-full bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white transition-colors"
          aria-label={t(lang, 'addBtn')}
        >
          <Plus size={20} />
        </button>
      </div>

      {dikrs.length === 0 ? (
        <div
          className="bg-slate-800/35 border border-slate-700/50 rounded-2xl p-6 text-center flex flex-col items-center gap-3 mb-6"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <p className="text-sm text-slate-400">{t(lang, 'librarySubtitle')}</p>
          <div className="flex flex-col sm:flex-row gap-2 w-full">
            <button
              type="button"
              onClick={onOpenLibrary}
              className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
            >
              <BookOpen size={15} />
              <span>{t(lang, 'browseAuthenticLibrary')}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus size={15} />
              <span>{t(lang, 'addBtn')}</span>
            </button>
          </div>
        </div>
      ) : (
        <ul className="flex flex-col gap-4 flex-1 pb-6">
          {dikrs.map((dikr, i) => {
            const linkedAuthentic = dikr.libraryId
              ? findAuthenticDikrById(dikr.libraryId)
              : undefined;
            const hifdhTargetId = linkedAuthentic ? linkedAuthentic.id : `custom:${dikr.id}`;

            return (
              <li
                key={dikr.id}
                className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4 flex flex-col gap-4 relative group animate-in slide-in-from-bottom-2"
                style={{ animationDelay: `${i * 40}ms`, animationFillMode: 'both' }}
              >
                <div className="flex flex-col gap-3" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                  {/* Title: full width, aligned with the UI language (bidi kept via dir=auto) */}
                  <h3
                    className={`text-lg font-medium text-white leading-snug break-words ${
                      lang === 'ar' ? 'text-right' : 'text-left'
                    }`}
                    dir="auto"
                  >
                    {dikr.name}
                  </h3>

                  <div className="flex justify-between items-start gap-3">
                  <div className="flex flex-col gap-2 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      {dikr.durationMs && (
                        <div className="text-xs text-slate-400 bg-slate-800/60 px-2 py-1 rounded-md inline-block border border-slate-700/30">
                          {t(lang, 'calibrated')}:{' '}
                          <span className="font-mono text-slate-300 ms-1" dir="ltr">
                            {(dikr.durationMs / 1000).toFixed(1)}s
                          </span>
                        </div>
                      )}
                      {dikr.recommendedCount && (
                        <span className="text-[11px] font-semibold text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-md">
                          {t(lang, 'timesCount', { count: dikr.recommendedCount })}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap mt-0.5">
                      {(() => {
                        const s = getStatsByFilter(
                          history.filter(h => h.dikrId === dikr.id),
                          'today'
                        );
                        return s.count > 0 ? (
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-medium text-blue-300 bg-blue-900/30 px-2 py-1 rounded-md">
                              {t(lang, 'todayCountShort')} {s.count}
                            </span>
                            {s.targetsReached > 0 && (
                              <span className="text-xs font-medium text-emerald-300 bg-emerald-900/30 px-2 py-1 rounded-md flex items-center">
                                <Target size={10} className="me-1" />
                                {s.targetsReached}
                              </span>
                            )}
                            {s.timeMs > 0 && (
                              <span className="text-xs font-medium text-amber-300 bg-amber-900/30 px-2 py-1 rounded-md">
                                {formatTime(s.timeMs, lang)}
                              </span>
                            )}
                          </div>
                        ) : null;
                      })()}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-0.5 shrink-0 bg-slate-800/80 rounded-lg backdrop-blur p-1">
                    {/* Sheet (source, translation) only exists for library-linked dikrs */}
                    {linkedAuthentic && (
                      <button
                        type="button"
                        onClick={() => setInspectingDikr(linkedAuthentic)}
                        className="text-slate-400 hover:text-blue-400 transition-colors p-1.5"
                        title={t(lang, 'viewAuthenticSheet')}
                        aria-label={t(lang, 'viewAuthenticSheet')}
                      >
                        <BookOpen size={16} />
                      </button>
                    )}
                    {/* Hifdh works for both library (authentic id) and custom (custom:<id>) dikrs */}
                    <button
                      type="button"
                      onClick={() => onStartHifdh(hifdhTargetId)}
                      className="text-slate-400 hover:text-purple-400 transition-colors p-1.5"
                      title={t(lang, 'memorizeHifdh')}
                      aria-label={t(lang, 'memorizeHifdh')}
                    >
                      <Brain size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewHistory(dikr.id)}
                      className="text-slate-500 hover:text-blue-400 transition-colors p-1.5"
                      title={t(lang, 'journalTitle')}
                    >
                      <History size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModalInput(dikr.name);
                        setModalConfig({
                          isOpen: true,
                          type: 'prompt',
                          title: t(lang, 'editDikrName'),
                          onConfirm: val => {
                            if (val && val.trim()) onEditDikr(dikr.id, val.trim());
                          },
                        });
                      }}
                      className="text-slate-500 hover:text-emerald-400 transition-colors p-1.5"
                      title={t(lang, 'editDikrName')}
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModalConfig({
                          isOpen: true,
                          type: 'confirm',
                          title: t(lang, 'delete'),
                          message: t(lang, 'confirmDeleteDikr'),
                          onConfirm: () => onDeleteDikr(dikr.id),
                        });
                      }}
                      className="text-slate-500 hover:text-red-400 transition-colors p-1.5"
                      title={t(lang, 'delete')}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  </div>
                </div>

                {!dikr.durationMs ? (
                  <button
                    type="button"
                    onClick={() => onStartSession(dikr.id, 'calibration')}
                    className="bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white w-full py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 mt-1"
                  >
                    <Ruler size={18} />
                    {t(lang, 'calibrateBtn')}
                  </button>
                ) : (
                  <div className="flex gap-2 mt-1" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                    <button
                      type="button"
                      onClick={() => onStartSession(dikr.id, 'free')}
                      className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-medium transition-colors flex flex-col items-center justify-center gap-1"
                    >
                      <InfinityIcon size={20} className="text-emerald-400" />
                      <span className="text-sm">{t(lang, 'freeMode')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePromptTarget(dikr.id)}
                      className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-medium transition-colors flex flex-col items-center justify-center gap-1"
                    >
                      <Target size={20} className="text-purple-400" />
                      <span className="text-sm">{t(lang, 'targetMode')}</span>
                    </button>
                    <button
                      type="button"
                      title={t(lang, 'recalibrateBtn')}
                      onClick={() => onStartSession(dikr.id, 'calibration')}
                      className="w-14 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-400 py-3 rounded-xl transition-colors flex flex-col items-center justify-center shrink-0"
                    >
                      <Ruler size={18} />
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Footer Actions */}
      <div className="mt-6 flex flex-col items-center justify-center gap-5 text-sm">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleShare}
            className="text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-full px-5 py-2.5 transition-colors flex items-center gap-2 font-medium border border-slate-700"
          >
            <Share2 size={16} /> {t(lang, 'shareAppShort')}
          </button>

          {!isStandalone && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="text-white bg-blue-600 hover:bg-blue-500 rounded-full px-5 py-2.5 transition-colors flex items-center gap-2 font-medium shadow-lg shadow-blue-900/20"
            >
              <Download size={16} /> {t(lang, 'installAppShort')}
            </button>
          )}
        </div>

        <a
          href="https://github.com/khalid10830/dikr-app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-slate-500 hover:text-slate-400 transition-colors pt-4 border-t border-slate-800/50 w-full max-w-[250px]"
        >
          <Github size={14} />
          <span className="text-xs font-medium">Open Source</span>
          <span className="text-[10px] opacity-40 mx-1">•</span>
          <span className="text-[10px] opacity-70">© 2026</span>
        </a>
      </div>

      {/* Authentic Sheet Modal for linked dikrs */}
      <AuthenticDikrModal
        dikr={inspectingDikr}
        lang={lang}
        isAdded={true}
        hifdhProgress={inspectingDikr ? hifdhProgress[inspectingDikr.id] : undefined}
        prefs={readingPrefs}
        onUpdatePrefs={onUpdateReadingPrefs}
        onClose={() => setInspectingDikr(null)}
        onAddToMyDikrs={onAddAuthenticDikr}
        onStartHifdh={onStartHifdh}
      />

      {/* ADD DIKR OVERLAY MODAL */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setIsAdding(false)}
          />
          <div
            className="bg-slate-800 border border-slate-700 w-full max-w-md max-h-[85vh] rounded-2xl shadow-2xl z-10 flex flex-col animate-in zoom-in-95 duration-200"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
          >
            <header className="flex items-center justify-between p-4 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-white">{t(lang, 'suggestedDikrs')}</h3>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </header>

            <div className="overflow-y-auto p-4 flex-1">
              {showCustomInput ? (
                <form
                  onSubmit={handleAddCustom}
                  className="flex flex-col gap-4 animate-in slide-in-from-right-4"
                >
                  <h4 className="text-sm font-medium text-slate-400">
                    {t(lang, 'customDikrLabel')}
                  </h4>
                  <textarea
                    autoFocus
                    rows={4}
                    placeholder={t(lang, 'customDikrPlaceholder')}
                    value={newName}
                    onChange={e => setNewName(e.target.value)}
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 placeholder-slate-600 resize-none"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowCustomInput(false)}
                      className="flex-1 bg-slate-700 text-white rounded-xl py-3 font-medium"
                    >
                      {t(lang, 'cancelBtn')}
                    </button>
                    <button
                      type="submit"
                      disabled={!newName.trim()}
                      className="flex-1 bg-blue-600 text-white rounded-xl py-3 font-medium disabled:opacity-50"
                    >
                      {t(lang, 'addBtn')}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAdding(false);
                      onOpenLibrary();
                    }}
                    className="flex items-center justify-center gap-2.5 p-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors font-semibold text-sm shadow-lg shadow-blue-900/25"
                  >
                    <BookOpen size={18} />
                    <span>{t(lang, 'browseAuthenticLibrary')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCustomInput(true)}
                    className="flex items-center justify-center gap-2 p-3.5 bg-slate-700/50 border border-slate-600/60 text-blue-300 rounded-xl hover:bg-slate-700 transition-colors mb-2 text-sm font-medium"
                  >
                    <Edit3 size={18} />
                    <span>{t(lang, 'addCustomDikr')}</span>
                  </button>

                  {templates.map((tpl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleAddTemplate(tpl)}
                      className="text-start bg-slate-800/60 hover:bg-slate-700 p-3.5 rounded-xl border border-slate-700/60 transition-colors"
                    >
                      <span
                        className="text-slate-200 text-base font-arabic leading-relaxed block text-right"
                        dir="rtl"
                      >
                        {tpl}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Custom Global Modals (Prompt / Confirm) */}
      {modalConfig.isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
          />
          <div
            className="bg-slate-800 border border-slate-700 w-full max-w-sm rounded-2xl shadow-2xl z-10 flex flex-col animate-in zoom-in-95 duration-200 overflow-hidden"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
          >
            <div className="p-6 flex flex-col gap-4 text-center">
              <h3 className="text-xl font-semibold text-white">{modalConfig.title}</h3>
              {modalConfig.message && (
                <p className="text-slate-400 text-sm">{modalConfig.message}</p>
              )}

              {modalConfig.type === 'prompt' && (
                <div className="flex flex-col gap-2 w-full mt-2">
                  <input
                    type="text"
                    autoFocus
                    value={modalInput}
                    onChange={e => setModalInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 text-center"
                  />
                  {modalConfig.estimatedTimeMs && parseInt(modalInput, 10) > 0 && (
                    <div className="text-xs font-medium text-slate-400 flex items-center justify-center gap-1.5 bg-slate-900/50 py-2 rounded-lg border border-slate-800">
                      <span>{t(lang, 'estimatedTime')}</span>
                      <span className="text-emerald-400" dir="ltr">
                        {formatTime(modalConfig.estimatedTimeMs * parseInt(modalInput, 10), lang)}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="flex border-t border-slate-700">
              <button
                type="button"
                onClick={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
                className={`flex-1 py-4 text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 transition-colors font-medium border-slate-700 ${
                  lang === 'ar' ? 'border-l' : 'border-r'
                }`}
              >
                {t(lang, 'cancelBtn')}
              </button>
              <button
                type="button"
                onClick={() => {
                  modalConfig.onConfirm(modalInput);
                  setModalConfig(prev => ({ ...prev, isOpen: false }));
                }}
                className="flex-1 py-4 text-blue-400 hover:text-blue-300 hover:bg-slate-700/50 transition-colors font-medium focus:outline-none"
              >
                {modalConfig.type === 'confirm' ? t(lang, 'confirmBtn') : t(lang, 'saveBtn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
