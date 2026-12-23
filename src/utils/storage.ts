import type {
  AuthenticDikr,
  DikrItem,
  ReadingPrefs,
  ReadingRoutineCategory,
  ReadingRoutineProgress,
} from '../types';
import { normalizeArabic } from './arabic';

export const STORAGE_SCHEMA_KEY = 'storage-schema-version';
export const CURRENT_SCHEMA_VERSION = '2';

export const DEFAULT_READING_PREFS: ReadingPrefs = {
  fontSize: 'md',
  showTranslation: true,
  showTransliteration: true,
  showVirtue: true,
};

/**
 * Requests persistent storage so mobile browsers (Safari/Chrome) are less likely
 * to evict localStorage data under storage pressure. Fails silently if unsupported.
 */
export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.storage &&
      typeof navigator.storage.persist === 'function'
    ) {
      const alreadyPersisted =
        typeof navigator.storage.persisted === 'function'
          ? await navigator.storage.persisted()
          : false;
      if (alreadyPersisted) return true;
      return await navigator.storage.persist();
    }
  } catch {
    // Ignore unsupported / restricted environments
  }
  return false;
}

/**
 * Migrates v1 dikr items to v2 by matching existing Arabic templates to the authentic library
 * without ever overwriting user-chosen names or calibrated durations (durationMs).
 */
export function migrateV1ToV2(
  dikrs: DikrItem[],
  library: AuthenticDikr[],
  storage: Pick<Storage, 'getItem' | 'setItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): { dikrs: DikrItem[]; migrated: boolean } {
  const existingVersion = storage?.getItem(STORAGE_SCHEMA_KEY);
  if (existingVersion === CURRENT_SCHEMA_VERSION) {
    return { dikrs, migrated: false };
  }

  const byNormalizedArabic = new Map<string, AuthenticDikr>();
  for (const item of library) {
    const normalized = normalizeArabic(item.arabic);
    if (normalized && !byNormalizedArabic.has(normalized)) {
      byNormalizedArabic.set(normalized, item);
    }
  }

  const updatedDikrs = dikrs.map(dikr => {
    if (dikr.libraryId) return dikr;

    const normalizedName = normalizeArabic(dikr.name);
    if (!normalizedName) return dikr;

    const match = byNormalizedArabic.get(normalizedName);
    if (!match) return dikr;

    return {
      ...dikr,
      libraryId: match.id,
      recommendedCount: dikr.recommendedCount ?? match.recommendedCount,
      arabicText: dikr.arabicText ?? match.arabic,
    };
  });

  try {
    storage?.setItem(STORAGE_SCHEMA_KEY, CURRENT_SCHEMA_VERSION);
  } catch {
    // Ignore storage quota errors
  }

  return { dikrs: updatedDikrs, migrated: true };
}

/**
 * Returns local YYYY-MM-DD date string for daily routine persistence.
 */
export function getTodayDateKey(now: number = Date.now()): string {
  const d = new Date(now);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getReadingStorageKey(category: ReadingRoutineCategory, dateKey: string): string {
  return `reading-progress-${dateKey}-${category}`;
}

export function loadReadingProgress(
  category: ReadingRoutineCategory,
  now: number = Date.now(),
  storage: Pick<Storage, 'getItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): ReadingRoutineProgress | null {
  if (!storage) return null;
  const dateKey = getTodayDateKey(now);
  try {
    const raw = storage.getItem(getReadingStorageKey(category, dateKey));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ReadingRoutineProgress;
    if (parsed && parsed.dateKey === dateKey && parsed.category === category) {
      return parsed;
    }
  } catch {
    // Ignore malformed JSON
  }
  return null;
}

export function saveReadingProgress(
  progress: ReadingRoutineProgress,
  storage: Pick<Storage, 'setItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): void {
  if (!storage) return;
  try {
    storage.setItem(
      getReadingStorageKey(progress.category, progress.dateKey),
      JSON.stringify(progress)
    );
  } catch {
    // Ignore quota errors
  }
}

export function clearReadingProgress(
  category: ReadingRoutineCategory,
  now: number = Date.now(),
  storage: Pick<Storage, 'removeItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): void {
  if (!storage) return;
  try {
    storage.removeItem(getReadingStorageKey(category, getTodayDateKey(now)));
  } catch {
    // Ignore errors
  }
}
