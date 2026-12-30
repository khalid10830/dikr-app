import { useState, useEffect, useRef, useMemo } from 'react';
import type {
  ActiveSessionBackup,
  AppDataSnapshot,
  AuthenticDikr,
  DikrItem,
  DikrSession,
  HifdhProgress,
  HifdhProgressMap,
  Language,
  ReadingPrefs,
  ReadingRoutineCategory,
  Screen,
  SessionEvent,
  SessionMode,
} from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { CheckCircle2 } from 'lucide-react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { HomeScreen } from './components/HomeScreen';
import { LibraryScreen } from './components/LibraryScreen';
import { ReadingModeScreen } from './components/ReadingModeScreen';
import { HifdhScreen } from './components/HifdhScreen';
import { HifdhPracticeScreen } from './components/HifdhPracticeScreen';
import { CalibrationScreen } from './components/CalibrationScreen';
import { SessionScreen } from './components/SessionScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { BottomNav } from './components/BottomNav';
import { SettingsModal } from './components/SettingsModal';
import { BackupModal } from './components/BackupModal';
import { Analytics } from '@vercel/analytics/react';
import { t } from './i18n';
import { triggerVibration, triggerTargetReachedFeedback } from './utils/feedback';
import { InstallBanner } from './components/InstallBanner';
import { AUTHENTIC_ADHKARS, findAuthenticDikrById } from './data/adhkars';
import { normalizeArabic } from './utils/arabic';
import {
  DEFAULT_READING_PREFS,
  migrateV1ToV2,
  requestPersistentStorage,
} from './utils/storage';
import { LAST_BACKUP_AT_KEY, shouldShowBackupReminder } from './utils/backup';
import { getDueHifdhItems } from './utils/hifdh';
import { startOpenTime } from './utils/openTime';

const baseDikrs: DikrItem[] = [];
const BOTTOM_NAV_SCREENS: readonly Screen[] = ['home', 'library', 'hifdh', 'history'];

function generateId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Runs v1 -> v2 migration directly on localStorage before persistent hooks read initial state.
 * Guarantees zero flash, zero data loss, and zero synchronous setState in useEffect.
 */
function ensureV1Migrated(): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem('dikr-list');
    const existing: DikrItem[] = raw ? (JSON.parse(raw) as DikrItem[]) : [];
    const { dikrs: migratedDikrs, migrated } = migrateV1ToV2(
      existing,
      AUTHENTIC_ADHKARS,
      window.localStorage
    );
    if (migrated && raw !== null) {
      window.localStorage.setItem('dikr-list', JSON.stringify(migratedDikrs));
    }
  } catch (error) {
    console.warn('v1->v2 migration check skipped:', error);
  }
}

function loadSavedSession(): ActiveSessionBackup | null {
  if (typeof window === 'undefined') return null;
  try {
    const str = window.localStorage.getItem('active-session-backup');
    return str ? (JSON.parse(str) as ActiveSessionBackup) : null;
  } catch {
    return null;
  }
}

function App() {
  // Run migration synchronously once on first render before hooks read dikr-list
  useState(() => {
    ensureV1Migrated();
    return true;
  });

  // --- PERSISTENT STATE ---
  const [hasSeenOnboarding, setHasSeenOnboarding] = useLocalStorage<boolean>(
    'has-seen-onboarding',
    false
  );
  const [dikrs, setDikrs] = useLocalStorage<DikrItem[]>('dikr-list', baseDikrs);
  const [history, setHistory] = useLocalStorage<DikrSession[]>('dikr-history', []);
  const [lang, setLang] = useLocalStorage<Language>('app-lang', 'fr');
  const [hifdhProgress, setHifdhProgress] = useLocalStorage<HifdhProgressMap>(
    'dikr-hifdh-progress',
    {}
  );
  const [readingPrefs, setReadingPrefs] = useLocalStorage<ReadingPrefs>(
    'dikr-reading-prefs',
    DEFAULT_READING_PREFS
  );
  const [lastBackupAt, setLastBackupAt] = useLocalStorage<number | null>(LAST_BACKUP_AT_KEY, null);

  useEffect(() => {
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    void requestPersistentStorage();
  }, []);

  // --- SESSION RECOVERY ---
  const [initialSavedSession] = useState<ActiveSessionBackup | null>(() => loadSavedSession());

  // --- NAVIGATION STATE ---
  const [currentScreen, setCurrentScreen] = useState<Screen>(
    initialSavedSession
      ? initialSavedSession.currentScreen
      : hasSeenOnboarding
        ? 'home'
        : 'onboarding'
  );
  const [isOnboardingFromHome, setIsOnboardingFromHome] = useState(false);
  const [selectedDikrId, setSelectedDikrId] = useState<string | null>(
    initialSavedSession ? initialSavedSession.selectedDikrId : null
  );
  const [sessionMode, setSessionMode] = useState<SessionMode>(
    initialSavedSession ? initialSavedSession.sessionMode : 'free'
  );
  const [targetCount, setTargetCount] = useState<number | undefined>(
    initialSavedSession ? initialSavedSession.targetCount : undefined
  );
  const [historyFilterId, setHistoryFilterId] = useState<string | undefined>(undefined);

  // Reading mode & Hifdh practice navigation params
  const [readingState, setReadingState] = useState<{
    category: ReadingRoutineCategory;
    restart: boolean;
    runKey: number;
  }>({ category: 'morning', restart: false, runKey: 0 });
  const [activeHifdhTargetId, setActiveHifdhTargetId] = useState<string | null>(null);

  // Global modals
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);

  // --- GLOBAL TIMER STATE (Lifting State Up) ---
  const [isTimerRunning, setIsTimerRunning] = useState(
    initialSavedSession ? initialSavedSession.isTimerRunning : false
  );

  // Temps d'ouverture anonyme : une séance rythmée compte même sans toucher l'écran.
  const isTimerRunningRef = useRef(isTimerRunning);
  useEffect(() => {
    isTimerRunningRef.current = isTimerRunning;
  }, [isTimerRunning]);
  useEffect(() => startOpenTime(() => isTimerRunningRef.current), []);
  const [elapsedTime, setElapsedTime] = useState(
    initialSavedSession ? initialSavedSession.elapsedTime : 0
  );
  const [startTime, setStartTime] = useState(() =>
    initialSavedSession
      ? initialSavedSession.isTimerRunning
        ? Date.now() - initialSavedSession.elapsedTime
        : initialSavedSession.startTime
      : 0
  );
  const [sessionEvents, setSessionEvents] = useState<SessionEvent[]>(
    initialSavedSession ? initialSavedSession.sessionEvents : []
  );
  const [isSessionSaved, setIsSessionSaved] = useState(false);

  const currentDikr = dikrs.find(d => d.id === selectedDikrId) || null;
  const currentCount = currentDikr?.durationMs ? Math.floor(elapsedTime / currentDikr.durationMs) : 0;

  const lastVibratedCountRef = useRef(
    initialSavedSession
      ? Math.floor(initialSavedSession.elapsedTime / (currentDikr?.durationMs || 1000))
      : 0
  );

  // Keep latest values in refs for the timer tick callback (no synchronous setState in useEffect)
  const tickMetaRef = useRef({
    currentDikr,
    sessionMode,
    targetCount,
    lang,
    isSessionSaved,
  });
  useEffect(() => {
    tickMetaRef.current = {
      currentDikr,
      sessionMode,
      targetCount,
      lang,
      isSessionSaved,
    };
  }, [currentDikr, sessionMode, targetCount, lang, isSessionSaved]);

  // --- PERSIST ACTIVE SESSION ---
  useEffect(() => {
    if (selectedDikrId) {
      const backup: ActiveSessionBackup = {
        selectedDikrId,
        sessionMode,
        targetCount,
        isTimerRunning,
        elapsedTime,
        startTime,
        sessionEvents,
        currentScreen,
        lastUpdate: Date.now(),
      };
      localStorage.setItem('active-session-backup', JSON.stringify(backup));
    }
  }, [
    currentScreen,
    selectedDikrId,
    sessionMode,
    targetCount,
    isTimerRunning,
    elapsedTime,
    startTime,
    sessionEvents,
  ]);

  // --- TIMER LOOP WITH TARGET-REACHED & MILESTONE VIBRATION ---
  useEffect(() => {
    if (!isTimerRunning) return;

    const interval = window.setInterval(() => {
      const nextElapsed = Date.now() - startTime;
      setElapsedTime(nextElapsed);

      const meta = tickMetaRef.current;
      if (!meta.currentDikr?.durationMs) return;

      const count = Math.floor(nextElapsed / meta.currentDikr.durationMs);

      if (
        meta.sessionMode === 'target' &&
        meta.targetCount &&
        count >= meta.targetCount
      ) {
        setIsTimerRunning(false);
        setSessionEvents(prev => [...prev, { time: Date.now(), action: 'pause' }]);
        triggerTargetReachedFeedback(
          meta.lang,
          meta.currentDikr.name,
          meta.targetCount,
          nextElapsed
        );

        if (!meta.isSessionSaved) {
          const newSession: DikrSession = {
            id: generateId(),
            dikrId: meta.currentDikr.id,
            dikrName: meta.currentDikr.name,
            date: Date.now(),
            durationMs: nextElapsed,
            count,
            mode: meta.sessionMode,
            target: meta.targetCount,
          };
          setHistory(prev => [newSession, ...prev]);
          setIsSessionSaved(true);
          tickMetaRef.current.isSessionSaved = true;
        }
        return;
      }

      if (count > 0 && count % 33 === 0 && count !== lastVibratedCountRef.current) {
        triggerVibration(50);
        lastVibratedCountRef.current = count;
      }
    }, 100);

    return () => {
      window.clearInterval(interval);
    };
  }, [isTimerRunning, startTime, setHistory]);

  const toggleTimer = () => {
    if (isTimerRunning) {
      setIsTimerRunning(false);
      setSessionEvents(prev => [...prev, { time: Date.now(), action: 'pause' }]);
    } else {
      setStartTime(Date.now() - elapsedTime);
      setIsTimerRunning(true);
      if (elapsedTime > 0) {
        setSessionEvents(prev => [...prev, { time: Date.now(), action: 'resume' }]);
      }
    }
  };

  const restartTimer = () => {
    setStartTime(Date.now());
    setElapsedTime(0);
    setIsTimerRunning(true);
    setSessionEvents([{ time: Date.now(), action: 'start' }]);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setElapsedTime(0);
    setIsSessionSaved(false);
    lastVibratedCountRef.current = 0;
  };

  // --- HANDLERS ---
  const handleCompleteOnboarding = () => {
    setHasSeenOnboarding(true);
    setIsOnboardingFromHome(false);
    setCurrentScreen('home');
  };

  const handleAddDikr = (name: string) => {
    const norm = normalizeArabic(name);
    const matchedAuthentic = AUTHENTIC_ADHKARS.find(
      item => normalizeArabic(item.arabic) === norm
    );

    const newDikr: DikrItem = {
      id: generateId(),
      name,
      durationMs: null,
      ...(matchedAuthentic
        ? {
            libraryId: matchedAuthentic.id,
            recommendedCount: matchedAuthentic.recommendedCount,
            arabicText: matchedAuthentic.arabic,
          }
        : {}),
    };
    setDikrs(prev => [newDikr, ...prev]);
    return newDikr;
  };

  const handleAddAuthenticDikr = (authentic: AuthenticDikr): DikrItem => {
    const existing = dikrs.find(
      d =>
        d.libraryId === authentic.id ||
        normalizeArabic(d.name) === normalizeArabic(authentic.arabic)
    );
    if (existing) return existing;

    const displayName =
      authentic.arabic.length <= 80 ? authentic.arabic : authentic.title[lang];

    const newDikr: DikrItem = {
      id: generateId(),
      name: displayName,
      durationMs: null,
      libraryId: authentic.id,
      recommendedCount: authentic.recommendedCount,
      arabicText: authentic.arabic,
    };
    setDikrs(prev => [newDikr, ...prev]);
    return newDikr;
  };

  const handleDeleteDikr = (id: string) => {
    setDikrs(prev => prev.filter(d => d.id !== id));
    const customTargetId = `custom:${id}`;
    setHifdhProgress(prev => {
      if (!(customTargetId in prev)) return prev;
      const next = { ...prev };
      delete next[customTargetId];
      return next;
    });
  };

  const handleEditDikr = (id: string, newName: string) => {
    setDikrs(prev => prev.map(d => (d.id === id ? { ...d, name: newName } : d)));
    setHistory(prev => prev.map(h => (h.dikrId === id ? { ...h, dikrName: newName } : h)));
  };

  const handleSaveCalibration = (duration: number) => {
    if (!currentDikr) return;

    setDikrs(prev =>
      prev.map(d => (d.id === currentDikr.id ? { ...d, durationMs: duration } : d))
    );

    const log: DikrSession = {
      id: generateId(),
      dikrId: currentDikr.id,
      dikrName: currentDikr.name,
      count: 1,
      durationMs: duration,
      mode: 'calibration',
      date: Date.now(),
    };
    setHistory(prev => [log, ...prev]);
  };

  const handleSaveSession = () => {
    if (currentDikr && currentDikr.durationMs) {
      const count = Math.floor(elapsedTime / currentDikr.durationMs);
      if (count > 0 || sessionMode === 'calibration') {
        const newSession: DikrSession = {
          id: generateId(),
          dikrId: currentDikr.id,
          dikrName: currentDikr.name,
          date: Date.now(),
          durationMs: elapsedTime,
          count,
          mode: sessionMode,
          target: targetCount,
        };
        setHistory(prev => [newSession, ...prev]);
        setIsSessionSaved(true);
      }
    }
  };

  const handleFinishSession = (shouldSave: boolean) => {
    if (shouldSave && !isSessionSaved) {
      handleSaveSession();
    }
    localStorage.removeItem('active-session-backup');
    resetTimer();
    setSelectedDikrId(null);
    setCurrentScreen('home');
  };

  const [sessionConfirm, setSessionConfirm] = useState<{
    dikrId: string;
    mode: SessionMode;
    target?: number;
  } | null>(null);

  const executeStartSession = (dikrId: string, mode: SessionMode, target?: number) => {
    resetTimer();
    setSelectedDikrId(dikrId);
    setSessionMode(mode);
    setTargetCount(target);
    setSessionEvents([{ time: Date.now(), action: 'start' }]);
    setCurrentScreen(mode === 'calibration' ? 'calibration' : 'session');
    setIsSessionSaved(false);
  };

  const startSession = (dikrId: string, mode: SessionMode, target?: number) => {
    if (isTimerRunning || elapsedTime > 0) {
      setSessionConfirm({ dikrId, mode, target });
      return;
    }
    executeStartSession(dikrId, mode, target);
  };

  const handleStartReading = (category: ReadingRoutineCategory, restart: boolean = false) => {
    setReadingState(prev => ({
      category,
      restart,
      runKey: prev.runKey + 1,
    }));
    setCurrentScreen('reading');
  };

  const handleCompleteReadingRoutine = (session: Omit<DikrSession, 'id'>) => {
    const newSession: DikrSession = {
      ...session,
      id: generateId(),
    };
    setHistory(prev => [newSession, ...prev]);
  };

  const handleStartHifdh = (targetId: string) => {
    setActiveHifdhTargetId(targetId);
    setCurrentScreen('hifdh-practice');
  };

  const handleUpdateHifdhProgress = (updated: HifdhProgress) => {
    setHifdhProgress(prev => ({
      ...prev,
      [updated.targetId]: updated,
    }));
  };

  const handleResetHifdhProgress = (targetId: string) => {
    setHifdhProgress(prev => {
      const next = { ...prev };
      delete next[targetId];
      return next;
    });
  };

  const handlePracticeRhythmicallyFromHifdh = (targetId: string, recommendedCount: number) => {
    let targetDikr: DikrItem | undefined;

    if (targetId.startsWith('custom:')) {
      const customId = targetId.slice('custom:'.length);
      targetDikr = dikrs.find(d => d.id === customId);
    } else {
      targetDikr = dikrs.find(d => d.libraryId === targetId);
      if (!targetDikr) {
        const authentic = findAuthenticDikrById(targetId);
        if (authentic) {
          targetDikr = handleAddAuthenticDikr(authentic);
        }
      }
    }

    if (!targetDikr) {
      setCurrentScreen('home');
      return;
    }

    if (targetDikr.durationMs) {
      startSession(targetDikr.id, 'target', recommendedCount);
    } else {
      startSession(targetDikr.id, 'calibration');
    }
  };

  const handleApplyBackupSnapshot = (snapshot: AppDataSnapshot) => {
    setDikrs(snapshot.dikrs);
    setHistory(snapshot.history);
    setHifdhProgress(snapshot.hifdh);
    setLang(snapshot.lang);
    setHasSeenOnboarding(snapshot.onboarding);
    setReadingPrefs(snapshot.readingPrefs);
  };

  // --- DERIVED UI FLAGS ---
  const isSessionActive = elapsedTime > 0;
  const isTargetReachedBadge =
    sessionMode === 'target' && targetCount && currentCount >= targetCount;
  const showBottomNav = (BOTTOM_NAV_SCREENS as readonly string[]).includes(currentScreen);

  const dueHifdhCount = useMemo(
    () => getDueHifdhItems(hifdhProgress, undefined, dikrs).length,
    [hifdhProgress, dikrs]
  );

  const showBackupReminder = useMemo(
    () => shouldShowBackupReminder(lastBackupAt, history.length),
    [lastBackupAt, history.length]
  );

  const currentSnapshot: AppDataSnapshot = {
    dikrs,
    history,
    hifdh: hifdhProgress,
    lang,
    onboarding: hasSeenOnboarding,
    readingPrefs,
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-slate-900 text-slate-50 w-full overflow-x-hidden relative font-sans">
      <Analytics />
      <InstallBanner lang={lang} />

      {/* Floating Active Session Badge — raised to bottom-24 when BottomNav is displayed */}
      {isSessionActive &&
        currentScreen !== 'session' &&
        currentScreen !== 'calibration' &&
        currentScreen !== 'onboarding' && (
          <button
            type="button"
            onClick={() =>
              setCurrentScreen(sessionMode === 'calibration' ? 'calibration' : 'session')
            }
            className={`fixed ${
              showBottomNav ? 'bottom-24' : 'bottom-8'
            } left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-full shadow-2xl flex items-center justify-center gap-3 text-sm font-semibold transition-colors ${
              isTargetReachedBadge
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                : 'bg-blue-600 hover:bg-blue-500 text-white animate-bounce'
            }`}
          >
            {isTargetReachedBadge ? (
              <CheckCircle2 size={16} className="text-white" />
            ) : (
              <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
            )}
            {isTargetReachedBadge ? t(lang, 'sessionFinishedBadge') : t(lang, 'sessionOngoing')}
          </button>
        )}

      {currentScreen === 'onboarding' && (
        <OnboardingScreen
          lang={lang}
          onChangeLang={setLang}
          onFinish={handleCompleteOnboarding}
          fromHomeScreen={isOnboardingFromHome}
        />
      )}

      {currentScreen === 'home' && (
        <HomeScreen
          lang={lang}
          onChangeLang={setLang}
          history={history}
          dikrs={dikrs}
          hifdhProgress={hifdhProgress}
          readingPrefs={readingPrefs}
          onUpdateReadingPrefs={setReadingPrefs}
          showBackupReminder={showBackupReminder}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenLibrary={() => setCurrentScreen('library')}
          onAddDikr={handleAddDikr}
          onAddAuthenticDikr={handleAddAuthenticDikr}
          onDeleteDikr={handleDeleteDikr}
          onEditDikr={handleEditDikr}
          onStartSession={startSession}
          onStartHifdh={handleStartHifdh}
          onViewHistory={id => {
            setHistoryFilterId(id);
            setCurrentScreen('history');
          }}
        />
      )}

      {currentScreen === 'library' && (
        <LibraryScreen
          lang={lang}
          onChangeLang={setLang}
          dikrs={dikrs}
          hifdhProgress={hifdhProgress}
          readingPrefs={readingPrefs}
          onUpdateReadingPrefs={setReadingPrefs}
          showBackupReminder={showBackupReminder}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onAddAuthenticDikr={handleAddAuthenticDikr}
          onStartReading={handleStartReading}
          onStartHifdh={handleStartHifdh}
        />
      )}

      {currentScreen === 'reading' && (
        <ReadingModeScreen
          key={`${readingState.category}-${readingState.runKey}`}
          lang={lang}
          category={readingState.category}
          restart={readingState.restart}
          prefs={readingPrefs}
          onUpdatePrefs={setReadingPrefs}
          onBack={() => setCurrentScreen('library')}
          onCompleteRoutine={handleCompleteReadingRoutine}
          onViewJournal={() => {
            setHistoryFilterId(undefined);
            setCurrentScreen('history');
          }}
        />
      )}

      {currentScreen === 'hifdh' && (
        <HifdhScreen
          lang={lang}
          onChangeLang={setLang}
          dikrs={dikrs}
          hifdhProgress={hifdhProgress}
          showBackupReminder={showBackupReminder}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onStartPractice={handleStartHifdh}
        />
      )}

      {currentScreen === 'hifdh-practice' && activeHifdhTargetId && (
        <HifdhPracticeScreen
          lang={lang}
          targetId={activeHifdhTargetId}
          progress={hifdhProgress[activeHifdhTargetId]}
          dikrs={dikrs}
          onBack={() => setCurrentScreen('hifdh')}
          onUpdateProgress={handleUpdateHifdhProgress}
          onResetProgress={handleResetHifdhProgress}
          onPracticeRhythmically={handlePracticeRhythmicallyFromHifdh}
        />
      )}

      {currentScreen === 'calibration' && currentDikr && (
        <CalibrationScreen
          lang={lang}
          dikr={currentDikr}
          elapsedTime={elapsedTime}
          isRunning={isTimerRunning}
          onToggle={toggleTimer}
          onRestart={restartTimer}
          onBack={() => setCurrentScreen('home')}
          onSave={handleSaveCalibration}
          onFinish={() => handleFinishSession(false)}
          onReset={resetTimer}
        />
      )}

      {currentScreen === 'session' && currentDikr && currentDikr.durationMs && (
        <SessionScreen
          lang={lang}
          dikr={currentDikr}
          mode={sessionMode}
          targetCount={targetCount}
          elapsedTime={elapsedTime}
          isRunning={isTimerRunning}
          sessionEvents={sessionEvents}
          onToggle={toggleTimer}
          onCancel={() => handleFinishSession(false)}
          onFinish={() => handleFinishSession(true)}
          onNavigateHome={() => setCurrentScreen('home')}
        />
      )}

      {currentScreen === 'history' && (
        <HistoryScreen
          lang={lang}
          history={history}
          dikrs={dikrs}
          filterDikrId={historyFilterId}
          filterDikrName={
            historyFilterId ? dikrs.find(d => d.id === historyFilterId)?.name : undefined
          }
          onBack={() => {
            setHistoryFilterId(undefined);
            setCurrentScreen('home');
          }}
          onClear={() => {
            setHistory(prev =>
              historyFilterId ? prev.filter(h => h.dikrId !== historyFilterId) : []
            );
          }}
          onDeleteSession={sid => {
            setHistory(prev => prev.filter(s => s.id !== sid));
          }}
          onEditDikr={(id, newName) => handleEditDikr(id, newName)}
          onDeleteDikr={id => {
            handleDeleteDikr(id);
            setHistoryFilterId(undefined);
            setCurrentScreen('home');
          }}
          onAddManualSession={session => {
            const newSession: DikrSession = {
              ...session,
              id: generateId(),
            };
            setHistory(prev => [newSession, ...prev]);
          }}
        />
      )}

      {/* Persistent Bottom Navigation on the 4 main tabs */}
      {showBottomNav && (
        <BottomNav
          lang={lang}
          currentScreen={currentScreen}
          dueHifdhCount={dueHifdhCount}
          onSelectScreen={screen => {
            if (screen === 'history') {
              setHistoryFilterId(undefined);
            }
            setCurrentScreen(screen);
          }}
        />
      )}

      {/* Global Settings Modal */}
      <SettingsModal
        lang={lang}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        lastBackupAt={lastBackupAt}
        showBackupReminder={showBackupReminder}
        onOpenBackup={() => setIsBackupOpen(true)}
        onShowTutorial={() => {
          setIsOnboardingFromHome(true);
          setCurrentScreen('onboarding');
        }}
      />

      {/* Global Backup & Transfer v2 Modal */}
      <BackupModal
        lang={lang}
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
        currentState={currentSnapshot}
        lastBackupAt={lastBackupAt}
        onMarkBackedUp={ts => setLastBackupAt(ts)}
        onApplySnapshot={handleApplyBackupSnapshot}
      />

      {/* Custom Global Modal for Session Replacement */}
      {sessionConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setSessionConfirm(null)}
          />
          <div
            className="bg-slate-800 border border-slate-700 w-full max-w-sm rounded-2xl shadow-2xl z-10 flex flex-col animate-in zoom-in-95 duration-200 overflow-hidden"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
          >
            <div className="p-6 flex flex-col gap-4 text-center">
              <h3 className="text-xl font-semibold text-white">{t(lang, 'sessionOngoing')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t(lang, 'replaceSessionPrompt')}
              </p>
            </div>
            <div className="flex border-t border-slate-700">
              <button
                type="button"
                onClick={() => setSessionConfirm(null)}
                className={`flex-1 py-4 text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 transition-colors font-medium border-slate-700 ${
                  lang === 'ar' ? 'border-l' : 'border-r'
                }`}
              >
                {t(lang, 'cancelBtn')}
              </button>
              <button
                type="button"
                onClick={() => {
                  executeStartSession(
                    sessionConfirm.dikrId,
                    sessionConfirm.mode,
                    sessionConfirm.target
                  );
                  setSessionConfirm(null);
                }}
                className="flex-1 py-4 text-emerald-400 hover:text-emerald-300 hover:bg-slate-700/50 transition-colors font-medium focus:outline-none"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
