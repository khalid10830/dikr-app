export type Screen =
  | 'onboarding'
  | 'home'
  | 'library'
  | 'reading'
  | 'hifdh'
  | 'hifdh-practice'
  | 'calibration'
  | 'session'
  | 'history';

export type SessionMode = 'free' | 'target' | 'calibration' | 'reading';
export type Language = 'fr' | 'en' | 'ar';

export type AdhkarCategory =
  | 'morning'
  | 'evening'
  | 'after_prayer'
  | 'sleep'
  | 'general'
  | 'protection';

export type ReadingRoutineCategory = 'morning' | 'evening' | 'after_prayer' | 'sleep';

export type AuthenticityGrade = 'quran' | 'sahih' | 'hasan';

export interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

export interface AdhkarSegment {
  ar: string;
  translit: string;
  fr: string;
  en: string;
}

export interface AuthenticDikr {
  id: string;
  categories: AdhkarCategory[];
  title: LocalizedText;
  arabic: string;
  transliteration: string;
  translation: {
    fr: string;
    en: string;
  };
  segments: AdhkarSegment[];
  recommendedCount: number;
  countByCategory?: Partial<Record<AdhkarCategory, number>>;
  source: LocalizedText;
  authenticity: AuthenticityGrade;
  virtue?: LocalizedText;
  isQuran?: boolean;
}

export interface DikrItem {
  id: string;
  name: string;
  durationMs: number | null; // null if not yet calibrated
  libraryId?: string;
  recommendedCount?: number;
  arabicText?: string;
}

export interface DikrSession {
  id: string;
  dikrId: string;
  dikrName: string;
  date: number; // timestamp
  durationMs: number;
  count: number;
  mode: SessionMode;
  target?: number;
}

export type HifdhLevel = 0 | 1 | 2 | 3 | 4 | 5;
export type HifdhQuality = 'hard' | 'hesitant' | 'fluent';

export interface HifdhProgress {
  targetId: string; // AuthenticDikr.id or `custom:${DikrItem.id}`
  level: HifdhLevel;
  subStep: number; // e.g., Level 2: 0 = easy (30% cloze), 1 = medium (60% cloze)
  lastPracticedAt: number;
  nextReviewAt: number;
  intervalDays: number;
  consecutiveFluentReviews: number;
  totalExercises: number;
}

export type HifdhProgressMap = Record<string, HifdhProgress>;

export interface ReadingPrefs {
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  showTranslation: boolean;
  showTransliteration: boolean;
  showVirtue: boolean;
}

export interface ReadingRoutineProgress {
  dateKey: string; // YYYY-MM-DD (local)
  category: ReadingRoutineCategory;
  currentIndex: number;
  remainingById: Record<string, number>;
  startedAt: number;
  completed: boolean;
}

export interface BackupPayloadV2 {
  schemaVersion: 2;
  exportedAt: number;
  appVersion: string;
  dikrs: DikrItem[];
  history: DikrSession[];
  hifdh: HifdhProgressMap;
  lang: Language;
  onboarding: boolean;
  readingPrefs?: ReadingPrefs;
}

export interface BackupPreview {
  sourceVersion: 1 | 2;
  exportedAt?: number;
  totalDikrs: number;
  totalHistory: number;
  totalHifdh: number;
  newDikrsCount: number;
  newHistoryCount: number;
  updatedHifdhCount: number;
}

export interface AppDataSnapshot {
  dikrs: DikrItem[];
  history: DikrSession[];
  hifdh: HifdhProgressMap;
  lang: Language;
  onboarding: boolean;
  readingPrefs: ReadingPrefs;
}

export interface AppState {
  dikrs: DikrItem[];
  history: DikrSession[];
}

export interface SessionEvent {
  time: number; // timestamp
  action: 'start' | 'pause' | 'resume';
}

export interface ActiveSessionBackup {
  selectedDikrId: string | null;
  sessionMode: SessionMode;
  targetCount: number | undefined;
  isTimerRunning: boolean;
  elapsedTime: number;
  startTime: number;
  sessionEvents: SessionEvent[];
  currentScreen: Screen;
  lastUpdate: number;
}
