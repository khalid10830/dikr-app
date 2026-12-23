import { describe, it, expect } from 'vitest';
import {
  buildBackupPayload,
  parseBackupJson,
  mergeBackupData,
  replaceWithBackupData,
  savePreImportSnapshot,
  hasPreImportSnapshot,
  restorePreImportSnapshot,
  shouldShowBackupReminder,
} from '../backup';
import { DEFAULT_READING_PREFS } from '../storage';
import type { AppDataSnapshot } from '../../types';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

const baseState: AppDataSnapshot = {
  dikrs: [
    {
      id: 'd-1',
      name: 'لا حول ولا قوة إلا بالله',
      durationMs: 1400,
      libraryId: 'hawqalah',
      recommendedCount: 100,
    },
    {
      id: 'd-2',
      name: 'أستغفر الله وأتوب إليه',
      durationMs: null,
      libraryId: 'istighfar-daily',
    },
  ],
  history: [
    {
      id: 's-1',
      dikrId: 'd-1',
      dikrName: 'لا حول ولا قوة إلا بالله',
      date: 1700000000000,
      durationMs: 46200,
      count: 33,
      mode: 'target',
      target: 33,
    },
  ],
  hifdh: {
    'ayat-al-kursi': {
      targetId: 'ayat-al-kursi',
      level: 2,
      subStep: 1,
      lastPracticedAt: 1700000000000,
      nextReviewAt: 1700000000000,
      intervalDays: 0,
      consecutiveFluentReviews: 0,
      totalExercises: 3,
    },
  },
  lang: 'fr',
  onboarding: true,
  readingPrefs: DEFAULT_READING_PREFS,
};

describe('backup v2 engine', () => {
  it('parses legacy v1 JSON files and produces accurate preview', () => {
    const v1Json = JSON.stringify({
      dikrs: [
        { id: 'legacy-1', name: 'سبحان الله وبحمده', durationMs: 900 },
      ],
      history: [
        {
          id: 's-legacy',
          dikrId: 'legacy-1',
          dikrName: 'سبحان الله وبحمده',
          date: 1700001000000,
          durationMs: 90000,
          count: 100,
          mode: 'free',
        },
      ],
      lang: 'ar',
      onboarding: true,
    });

    const { payload, preview } = parseBackupJson(v1Json, baseState);
    expect(preview.sourceVersion).toBe(1);
    expect(preview.totalDikrs).toBe(1);
    expect(preview.newDikrsCount).toBe(1);
    expect(preview.totalHistory).toBe(1);
    expect(preview.newHistoryCount).toBe(1);
    expect(preview.totalHifdh).toBe(0);
    expect(payload.schemaVersion).toBe(2);
    expect(payload.lang).toBe('ar');
  });

  it('rejects invalid JSON or malformed backup structures', () => {
    expect(() => parseBackupJson('{bad json', baseState)).toThrow('INVALID_JSON');
    expect(() => parseBackupJson(JSON.stringify({ foo: 'bar' }), baseState)).toThrow(
      'INVALID_BACKUP_STRUCTURE'
    );
  });

  it('merges without duplicates, preserves local calibration, adopts missing calibration, and keeps highest Hifdh progress', () => {
    const incomingState: AppDataSnapshot = {
      dikrs: [
        // Same libraryId as d-1, different id & different calibration -> local 1400ms must win!
        {
          id: 'other-device-1',
          name: 'لا حول ولا قوة إلا بالله',
          durationMs: 2200,
          libraryId: 'hawqalah',
        },
        // Same libraryId as d-2 where local was null -> incoming 1100ms must be adopted!
        {
          id: 'other-device-2',
          name: 'أستغفر الله وأتوب إليه',
          durationMs: 1100,
          libraryId: 'istighfar-daily',
        },
        // Brand new dikr
        {
          id: 'd-3',
          name: 'Custom new',
          durationMs: 1800,
        },
      ],
      history: [
        // Duplicate by id -> must be deduplicated
        { ...baseState.history[0] },
        // Duplicate by composite key (different id, same dikrId/date/count/mode) -> deduplicated
        { ...baseState.history[0], id: 'different-id-same-session' },
        // New reading session
        {
          id: 's-2',
          dikrId: 'reading-morning',
          dikrName: 'Adhkars du Matin',
          date: 1700005000000,
          durationMs: 120000,
          count: 42,
          mode: 'reading',
        },
      ],
      hifdh: {
        // Higher level than local (4 > 2) -> incoming wins, totalExercises = max(3, 5)
        'ayat-al-kursi': {
          targetId: 'ayat-al-kursi',
          level: 4,
          subStep: 0,
          lastPracticedAt: 1700005000000,
          nextReviewAt: 1700091400000,
          intervalDays: 1,
          consecutiveFluentReviews: 1,
          totalExercises: 5,
        },
        // New Hifdh entry
        'sayyid-al-istighfar': {
          targetId: 'sayyid-al-istighfar',
          level: 1,
          subStep: 0,
          lastPracticedAt: 1700005000000,
          nextReviewAt: 1700005000000,
          intervalDays: 0,
          consecutiveFluentReviews: 0,
          totalExercises: 1,
        },
      },
      lang: 'en',
      onboarding: true,
      readingPrefs: DEFAULT_READING_PREFS,
    };

    const payload = buildBackupPayload(incomingState, '2.0.0', 1700006000000);
    const merged = mergeBackupData(baseState, payload);

    // 2 existing + 1 new = 3 dikrs (no duplicates)
    expect(merged.dikrs).toHaveLength(3);
    expect(merged.dikrs.find(d => d.libraryId === 'hawqalah')?.durationMs).toBe(1400);
    expect(merged.dikrs.find(d => d.libraryId === 'istighfar-daily')?.durationMs).toBe(1100);
    expect(merged.dikrs.find(d => d.id === 'd-3')).toBeDefined();

    // 1 existing + 1 new = 2 history entries (sorted descending by date)
    expect(merged.history).toHaveLength(2);
    expect(merged.history[0].id).toBe('s-2');
    expect(merged.history[1].id).toBe('s-1');

    // Hifdh keeps level 4 and adds sayyid-al-istighfar
    expect(merged.hifdh['ayat-al-kursi'].level).toBe(4);
    expect(merged.hifdh['ayat-al-kursi'].totalExercises).toBe(5);
    expect(merged.hifdh['sayyid-al-istighfar'].level).toBe(1);

    // Merge preserves current device language
    expect(merged.lang).toBe('fr');

    // Replace mode adopts incoming language & exact datasets
    const replaced = replaceWithBackupData(payload);
    expect(replaced.lang).toBe('en');
    expect(replaced.dikrs).toHaveLength(3);
  });

  it('saves and restores pre-import snapshot for 1-click undo', () => {
    const storage = createMemoryStorage();
    expect(hasPreImportSnapshot(storage)).toBe(false);

    savePreImportSnapshot(baseState, storage);
    expect(hasPreImportSnapshot(storage)).toBe(true);

    const restored = restorePreImportSnapshot(storage);
    expect(restored).toEqual(baseState);
    // Consumed once restored
    expect(hasPreImportSnapshot(storage)).toBe(false);
  });

  it('triggers backup reminder only when >= 20 sessions and > 30 days since last backup', () => {
    const now = 1750000000000;
    const thirtyOneDaysAgo = now - 31 * 24 * 60 * 60 * 1000;
    const tenDaysAgo = now - 10 * 24 * 60 * 60 * 1000;

    expect(shouldShowBackupReminder(null, 19, now)).toBe(false);
    expect(shouldShowBackupReminder(null, 20, now)).toBe(true);
    expect(shouldShowBackupReminder(tenDaysAgo, 50, now)).toBe(false);
    expect(shouldShowBackupReminder(thirtyOneDaysAgo, 20, now)).toBe(true);
  });

  it('remaps session.dikrId and custom:<id> Hifdh keys when merging matching dikrs with different device IDs', () => {
    const deviceA: AppDataSnapshot = {
      dikrs: [
        {
          id: 'deviceA-hawqalah',
          name: 'لا حول ولا قوة إلا بالله',
          durationMs: 1400,
          libraryId: 'hawqalah',
        },
        {
          id: 'deviceA-custom',
          name: 'Mon Dikr Perso',
          durationMs: 2000,
        },
      ],
      history: [
        {
          id: 'h-a1',
          dikrId: 'deviceA-hawqalah',
          dikrName: 'لا حول ولا قوة إلا بالله',
          date: 1700000000000,
          durationMs: 46200,
          count: 33,
          mode: 'target',
          target: 33,
        },
      ],
      hifdh: {
        'custom:deviceA-custom': {
          targetId: 'custom:deviceA-custom',
          level: 2,
          subStep: 0,
          lastPracticedAt: 1700000000000,
          nextReviewAt: 1700000000000,
          intervalDays: 0,
          consecutiveFluentReviews: 0,
          totalExercises: 1,
        },
      },
      lang: 'fr',
      onboarding: true,
      readingPrefs: DEFAULT_READING_PREFS,
    };

    const deviceBPayload = buildBackupPayload(
      {
        dikrs: [
          {
            id: 'deviceB-hawqalah',
            name: 'لا حول ولا قوة إلا بالله',
            durationMs: 1800,
            libraryId: 'hawqalah',
          },
          {
            id: 'deviceB-custom',
            name: 'Mon Dikr Perso',
            durationMs: 2500,
          },
        ],
        history: [
          // Same session as h-a1 with different device dikrId & session id -> must deduplicate via remapped composite key!
          {
            id: 'h-b-dup',
            dikrId: 'deviceB-hawqalah',
            dikrName: 'لا حول ولا قوة إلا بالله',
            date: 1700000000000,
            durationMs: 46200,
            count: 33,
            mode: 'target',
            target: 33,
          },
          // Genuine new session from device B -> dikrId must be remapped to deviceA-hawqalah
          {
            id: 'h-b-new',
            dikrId: 'deviceB-hawqalah',
            dikrName: 'لا حول ولا قوة إلا بالله',
            date: 1700009000000,
            durationMs: 50000,
            count: 50,
            mode: 'free',
          },
        ],
        hifdh: {
          'custom:deviceB-custom': {
            targetId: 'custom:deviceB-custom',
            level: 4,
            subStep: 0,
            lastPracticedAt: 1700009000000,
            nextReviewAt: 1700095400000,
            intervalDays: 1,
            consecutiveFluentReviews: 0,
            totalExercises: 4,
          },
        },
        lang: 'fr',
        onboarding: true,
        readingPrefs: DEFAULT_READING_PREFS,
      },
      '2.0.0',
      1700010000000
    );

    const merged = mergeBackupData(deviceA, deviceBPayload);

    expect(merged.dikrs).toHaveLength(2);
    // Deduplicated duplicate + remapped new session
    expect(merged.history).toHaveLength(2);
    const newSession = merged.history.find(h => h.id === 'h-b-new');
    expect(newSession?.dikrId).toBe('deviceA-hawqalah');

    // Hifdh custom entry remapped to deviceA-custom with higher level 4 preserved and no orphan key
    expect(merged.hifdh['custom:deviceB-custom']).toBeUndefined();
    expect(merged.hifdh['custom:deviceA-custom']?.targetId).toBe('custom:deviceA-custom');
    expect(merged.hifdh['custom:deviceA-custom']?.level).toBe(4);
    expect(merged.hifdh['custom:deviceA-custom']?.totalExercises).toBe(4);
  });
});
