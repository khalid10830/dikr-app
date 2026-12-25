import type {
  AppDataSnapshot,
  BackupPayloadV2,
  BackupPreview,
  DikrItem,
  DikrSession,
  HifdhLevel,
  HifdhProgress,
  HifdhProgressMap,
  Language,
  ReadingPrefs,
  SessionMode,
} from '../types';
import { normalizeArabic } from './arabic';
import { DEFAULT_READING_PREFS } from './storage';

export const PRE_IMPORT_SNAPSHOT_KEY = 'dikr-pre-import-snapshot';
export const LAST_BACKUP_AT_KEY = 'dikr-last-backup-at';

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const VALID_LANGS: readonly Language[] = ['fr', 'en', 'ar'];
const VALID_MODES: readonly SessionMode[] = ['free', 'target', 'calibration', 'reading'];

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeDikrItem(raw: unknown): DikrItem | null {
  if (!isObject(raw)) return null;
  if (typeof raw.id !== 'string' || typeof raw.name !== 'string') return null;
  const durationMs =
    typeof raw.durationMs === 'number' && Number.isFinite(raw.durationMs) && raw.durationMs > 0
      ? raw.durationMs
      : null;

  const item: DikrItem = {
    id: raw.id,
    name: raw.name,
    durationMs,
  };
  if (typeof raw.libraryId === 'string' && raw.libraryId.length > 0) {
    item.libraryId = raw.libraryId;
  }
  if (typeof raw.recommendedCount === 'number' && raw.recommendedCount > 0) {
    item.recommendedCount = raw.recommendedCount;
  }
  if (typeof raw.arabicText === 'string' && raw.arabicText.length > 0) {
    item.arabicText = raw.arabicText;
  }
  return item;
}

function sanitizeSession(raw: unknown): DikrSession | null {
  if (!isObject(raw)) return null;
  if (
    typeof raw.id !== 'string' ||
    typeof raw.dikrId !== 'string' ||
    typeof raw.dikrName !== 'string' ||
    typeof raw.date !== 'number' ||
    typeof raw.count !== 'number'
  ) {
    return null;
  }
  const mode: SessionMode =
    typeof raw.mode === 'string' && (VALID_MODES as readonly string[]).includes(raw.mode)
      ? (raw.mode as SessionMode)
      : 'free';

  const session: DikrSession = {
    id: raw.id,
    dikrId: raw.dikrId,
    dikrName: raw.dikrName,
    date: raw.date,
    durationMs: typeof raw.durationMs === 'number' && raw.durationMs >= 0 ? raw.durationMs : 0,
    count: raw.count,
    mode,
  };
  if (typeof raw.target === 'number' && raw.target > 0) {
    session.target = raw.target;
  }
  return session;
}

function sanitizeHifdhProgress(raw: unknown): HifdhProgress | null {
  if (!isObject(raw)) return null;
  if (typeof raw.targetId !== 'string' || typeof raw.level !== 'number') return null;
  const clampedLevel = Math.max(0, Math.min(5, Math.floor(raw.level))) as HifdhLevel;
  return {
    targetId: raw.targetId,
    level: clampedLevel,
    subStep: typeof raw.subStep === 'number' && raw.subStep >= 0 ? Math.floor(raw.subStep) : 0,
    lastPracticedAt: typeof raw.lastPracticedAt === 'number' ? raw.lastPracticedAt : 0,
    nextReviewAt: typeof raw.nextReviewAt === 'number' ? raw.nextReviewAt : 0,
    intervalDays: typeof raw.intervalDays === 'number' && raw.intervalDays >= 0 ? raw.intervalDays : 0,
    consecutiveFluentReviews:
      typeof raw.consecutiveFluentReviews === 'number' && raw.consecutiveFluentReviews >= 0
        ? Math.floor(raw.consecutiveFluentReviews)
        : 0,
    totalExercises:
      typeof raw.totalExercises === 'number' && raw.totalExercises >= 0
        ? Math.floor(raw.totalExercises)
        : 0,
  };
}

function sanitizeReadingPrefs(raw: unknown): ReadingPrefs | undefined {
  if (!isObject(raw)) return undefined;
  const validSizes = ['sm', 'md', 'lg', 'xl'] as const;
  const fontSize =
    typeof raw.fontSize === 'string' && (validSizes as readonly string[]).includes(raw.fontSize)
      ? (raw.fontSize as ReadingPrefs['fontSize'])
      : DEFAULT_READING_PREFS.fontSize;

  return {
    fontSize,
    showTranslation:
      typeof raw.showTranslation === 'boolean'
        ? raw.showTranslation
        : DEFAULT_READING_PREFS.showTranslation,
    showTransliteration:
      typeof raw.showTransliteration === 'boolean'
        ? raw.showTransliteration
        : DEFAULT_READING_PREFS.showTransliteration,
    showVirtue:
      typeof raw.showVirtue === 'boolean' ? raw.showVirtue : DEFAULT_READING_PREFS.showVirtue,
  };
}

export function buildBackupPayload(
  state: AppDataSnapshot,
  appVersion: string = '2.0.0',
  now: number = Date.now()
): BackupPayloadV2 {
  return {
    schemaVersion: 2,
    exportedAt: now,
    appVersion,
    dikrs: state.dikrs,
    history: state.history,
    hifdh: state.hifdh,
    lang: state.lang,
    onboarding: state.onboarding,
    readingPrefs: state.readingPrefs,
  };
}

function pickBestHifdh(a: HifdhProgress, b: HifdhProgress): HifdhProgress {
  let winner = a;
  if (b.level > a.level) {
    winner = b;
  } else if (b.level === a.level) {
    if (b.subStep > a.subStep) {
      winner = b;
    } else if (b.subStep === a.subStep && b.lastPracticedAt > a.lastPracticedAt) {
      winner = b;
    }
  }

  return {
    ...winner,
    totalExercises: Math.max(a.totalExercises, b.totalExercises),
    consecutiveFluentReviews: Math.max(
      winner.consecutiveFluentReviews,
      a.level === b.level ? Math.max(a.consecutiveFluentReviews, b.consecutiveFluentReviews) : winner.consecutiveFluentReviews
    ),
  };
}

function historyCompositeKey(s: DikrSession): string {
  return `${s.dikrId}|${s.date}|${s.count}|${s.mode}`;
}

export function mergeBackupData(
  current: AppDataSnapshot,
  incoming: BackupPayloadV2
): AppDataSnapshot {
  // 1. Merge Dikrs (match by id, libraryId, or normalized name) and track remapped IDs
  const mergedDikrs: DikrItem[] = current.dikrs.map(d => ({ ...d }));
  const dikrIdMap = new Map<string, string>();

  for (const inc of incoming.dikrs) {
    const incNorm = normalizeArabic(inc.name);
    const existingIdx = mergedDikrs.findIndex(existing => {
      if (existing.id === inc.id) return true;
      if (existing.libraryId && inc.libraryId && existing.libraryId === inc.libraryId) return true;
      if (incNorm.length > 0 && normalizeArabic(existing.name) === incNorm) return true;
      return false;
    });

    if (existingIdx >= 0) {
      const existing = mergedDikrs[existingIdx];
      if (inc.id !== existing.id) {
        dikrIdMap.set(inc.id, existing.id);
      }
      mergedDikrs[existingIdx] = {
        ...existing,
        // Preserve local calibration; adopt incoming only if local is uncalibrated
        durationMs: existing.durationMs ?? inc.durationMs,
        libraryId: existing.libraryId ?? inc.libraryId,
        recommendedCount: existing.recommendedCount ?? inc.recommendedCount,
        arabicText: existing.arabicText ?? inc.arabicText,
      };
    } else {
      mergedDikrs.push({ ...inc });
    }
  }

  // 2. Merge History (remap incoming dikrId before deduplication by id & composite key)
  const seenIds = new Set<string>();
  const seenComposites = new Set<string>();
  const mergedHistory: DikrSession[] = [];

  const remappedIncomingHistory: DikrSession[] = incoming.history.map(session => {
    const mappedDikrId = dikrIdMap.get(session.dikrId);
    return mappedDikrId ? { ...session, dikrId: mappedDikrId } : { ...session };
  });

  for (const session of [...current.history, ...remappedIncomingHistory]) {
    const comp = historyCompositeKey(session);
    if (seenIds.has(session.id) || seenComposites.has(comp)) {
      continue;
    }
    seenIds.add(session.id);
    seenComposites.add(comp);
    mergedHistory.push({ ...session });
  }
  mergedHistory.sort((a, b) => b.date - a.date);

  // 3. Merge Hifdh (remap custom:<oldId> keys when custom dikrs merged, keep most advanced)
  const mergedHifdh: HifdhProgressMap = { ...current.hifdh };
  for (const [rawTargetId, incProgress] of Object.entries(incoming.hifdh)) {
    let finalTargetId = rawTargetId;
    if (rawTargetId.startsWith('custom:')) {
      const oldId = rawTargetId.slice('custom:'.length);
      const mappedId = dikrIdMap.get(oldId);
      if (mappedId) {
        finalTargetId = `custom:${mappedId}`;
      }
    }

    const normalizedProgress: HifdhProgress =
      finalTargetId === incProgress.targetId
        ? { ...incProgress }
        : { ...incProgress, targetId: finalTargetId };

    const existing = mergedHifdh[finalTargetId];
    if (!existing) {
      mergedHifdh[finalTargetId] = normalizedProgress;
    } else {
      mergedHifdh[finalTargetId] = pickBestHifdh(existing, normalizedProgress);
    }
  }

  return {
    dikrs: mergedDikrs,
    history: mergedHistory,
    hifdh: mergedHifdh,
    lang: current.lang,
    onboarding: current.onboarding || incoming.onboarding,
    readingPrefs: current.readingPrefs,
  };
}

export function replaceWithBackupData(
  incoming: BackupPayloadV2,
  fallbackReadingPrefs: ReadingPrefs = DEFAULT_READING_PREFS
): AppDataSnapshot {
  return {
    dikrs: incoming.dikrs.map(d => ({ ...d })),
    history: [...incoming.history].sort((a, b) => b.date - a.date),
    hifdh: { ...incoming.hifdh },
    lang: incoming.lang,
    onboarding: incoming.onboarding,
    readingPrefs: incoming.readingPrefs ?? fallbackReadingPrefs,
  };
}

export function parseBackupJson(
  raw: string,
  current: AppDataSnapshot
): { payload: BackupPayloadV2; preview: BackupPreview } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('INVALID_JSON');
  }

  if (!isObject(parsed) || !Array.isArray(parsed.dikrs) || !Array.isArray(parsed.history)) {
    throw new Error('INVALID_BACKUP_STRUCTURE');
  }

  const sourceVersion: 1 | 2 = parsed.schemaVersion === 2 ? 2 : 1;
  const dikrs = parsed.dikrs.map(sanitizeDikrItem).filter((d): d is DikrItem => d !== null);
  const history = parsed.history.map(sanitizeSession).filter((s): s is DikrSession => s !== null);

  const hifdh: HifdhProgressMap = {};
  if (isObject(parsed.hifdh)) {
    for (const [key, val] of Object.entries(parsed.hifdh)) {
      const sanitized = sanitizeHifdhProgress(val);
      if (sanitized) {
        hifdh[key] = sanitized;
      }
    }
  }

  const lang: Language =
    typeof parsed.lang === 'string' && (VALID_LANGS as readonly string[]).includes(parsed.lang)
      ? (parsed.lang as Language)
      : current.lang;

  const onboarding =
    typeof parsed.onboarding === 'boolean' ? parsed.onboarding : true;

  const exportedAt =
    typeof parsed.exportedAt === 'number' && Number.isFinite(parsed.exportedAt)
      ? parsed.exportedAt
      : undefined;

  const payload: BackupPayloadV2 = {
    schemaVersion: 2,
    exportedAt: exportedAt ?? Date.now(),
    appVersion: typeof parsed.appVersion === 'string' ? parsed.appVersion : '1.x',
    dikrs,
    history,
    hifdh,
    lang,
    onboarding,
    readingPrefs: sanitizeReadingPrefs(parsed.readingPrefs),
  };

  const merged = mergeBackupData(current, payload);
  const newDikrsCount = Math.max(0, merged.dikrs.length - current.dikrs.length);
  const newHistoryCount = Math.max(0, merged.history.length - current.history.length);

  let updatedHifdhCount = 0;
  for (const [targetId, mergedProg] of Object.entries(merged.hifdh)) {
    const curProg = current.hifdh[targetId];
    if (
      !curProg ||
      mergedProg.level > curProg.level ||
      mergedProg.subStep > curProg.subStep ||
      mergedProg.totalExercises > curProg.totalExercises
    ) {
      updatedHifdhCount++;
    }
  }

  const preview: BackupPreview = {
    sourceVersion,
    exportedAt,
    totalDikrs: dikrs.length,
    totalHistory: history.length,
    totalHifdh: Object.keys(hifdh).length,
    newDikrsCount,
    newHistoryCount,
    updatedHifdhCount,
  };

  return { payload, preview };
}

export function savePreImportSnapshot(
  current: AppDataSnapshot,
  storage: Pick<Storage, 'setItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): void {
  if (!storage) return;
  try {
    storage.setItem(PRE_IMPORT_SNAPSHOT_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage errors
  }
}

export function hasPreImportSnapshot(
  storage: Pick<Storage, 'getItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): boolean {
  if (!storage) return false;
  try {
    return Boolean(storage.getItem(PRE_IMPORT_SNAPSHOT_KEY));
  } catch {
    return false;
  }
}

export function restorePreImportSnapshot(
  storage: Pick<Storage, 'getItem' | 'removeItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): AppDataSnapshot | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(PRE_IMPORT_SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AppDataSnapshot;
    if (!parsed || !Array.isArray(parsed.dikrs) || !Array.isArray(parsed.history)) {
      return null;
    }
    storage.removeItem(PRE_IMPORT_SNAPSHOT_KEY);
    return parsed;
  } catch {
    return null;
  }
}

export function clearPreImportSnapshot(
  storage: Pick<Storage, 'removeItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): void {
  if (!storage) return;
  try {
    storage.removeItem(PRE_IMPORT_SNAPSHOT_KEY);
  } catch {
    // Ignore errors
  }
}

/**
 * iOS / iPadOS has no real "download" for web apps: a blob download is routed
 * through the same share sheet / Quick Look as navigator.share. Offering both
 * buttons there is redundant.
 */
export function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/.test(ua)) return true;
  // iPadOS 13+ reports itself as "Macintosh"
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
}

/**
 * Chrome (Android/desktop) only allows a fixed list of file extensions in
 * navigator.share() (txt, pdf, images, audio, video...). `.json` is NOT in it:
 * canShare() still returns true, but share() rejects with NotAllowedError.
 * So outside iOS we share the backup as a plain-text `.txt` file (content is
 * still JSON, the importer accepts both extensions).
 */
function getShareFileSpec(baseName: string): { name: string; type: string } {
  return isIOSDevice()
    ? { name: `${baseName}.json`, type: 'application/json' }
    : { name: `${baseName}.txt`, type: 'text/plain' };
}

export function canUseNativeFileShare(): boolean {
  if (
    typeof navigator === 'undefined' ||
    typeof navigator.share !== 'function' ||
    typeof navigator.canShare !== 'function' ||
    typeof File === 'undefined'
  ) {
    return false;
  }
  try {
    const spec = getShareFileSpec('dikr-backup');
    const testFile = new File(['{}'], spec.name, { type: spec.type });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

export async function exportBackupFile(
  payload: BackupPayloadV2,
  method: 'share' | 'download',
  shareTitle: string = 'Dikr App Backup'
): Promise<'shared' | 'downloaded' | 'share-fallback' | 'cancelled'> {
  const dateStr = new Date(payload.exportedAt).toISOString().split('T')[0];
  const baseName = `dikr-backup-${dateStr}`;
  const fileName = `${baseName}.json`;
  const jsonText = JSON.stringify(payload, null, 2);

  if (method === 'share' && canUseNativeFileShare()) {
    try {
      const spec = getShareFileSpec(baseName);
      const file = new File([jsonText], spec.name, { type: spec.type });
      await navigator.share({
        title: shareTitle,
        files: [file],
      });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to classic download if native share failed unexpectedly
    }
  }

  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  // Revoking synchronously can abort the download on some mobile browsers
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return method === 'share' ? 'share-fallback' : 'downloaded';
}

export function shouldShowBackupReminder(
  lastBackupAt: number | null,
  historyCount: number,
  now: number = Date.now()
): boolean {
  if (historyCount < 20) return false;
  if (lastBackupAt === null) return true;
  return now - lastBackupAt > THIRTY_DAYS_MS;
}
