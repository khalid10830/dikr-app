import { describe, it, expect } from 'vitest';
import {
  CURRENT_SCHEMA_VERSION,
  STORAGE_SCHEMA_KEY,
  migrateV1ToV2,
  getTodayDateKey,
  loadReadingProgress,
  saveReadingProgress,
  clearReadingProgress,
} from '../storage';
import { AUTHENTIC_ADHKARS } from '../../data/adhkars';
import { dikrTemplates } from '../../i18n';
import type { DikrItem, ReadingRoutineProgress } from '../../types';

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

describe('storage & v1->v2 migration', () => {
  it('links all 7 v1 templates to authentic library entries while preserving name and durationMs', () => {
    const storage = createMemoryStorage();
    const v1Dikrs: DikrItem[] = dikrTemplates.fr.map((tpl, i) => ({
      id: `v1-${i}`,
      name: tpl,
      durationMs: 1200 + i * 100,
    }));

    // Add a custom non-library dikr too
    v1Dikrs.push({
      id: 'custom-1',
      name: 'Mon dikr personnel spécial',
      durationMs: 2500,
    });

    const result = migrateV1ToV2(v1Dikrs, AUTHENTIC_ADHKARS, storage);
    expect(result.migrated).toBe(true);
    expect(storage.getItem(STORAGE_SCHEMA_KEY)).toBe(CURRENT_SCHEMA_VERSION);
    expect(result.dikrs).toHaveLength(8);

    // Every one of the 7 v1 templates should now have libraryId, recommendedCount, arabicText
    for (let i = 0; i < 7; i++) {
      expect(result.dikrs[i].libraryId).toBeTruthy();
      expect(result.dikrs[i].recommendedCount).toBeGreaterThan(0);
      expect(result.dikrs[i].arabicText).toBeTruthy();
      // Name and calibration must never be overwritten
      expect(result.dikrs[i].name).toBe(v1Dikrs[i].name);
      expect(result.dikrs[i].durationMs).toBe(v1Dikrs[i].durationMs);
    }

    // Custom dikr remains untouched
    expect(result.dikrs[7].libraryId).toBeUndefined();
    expect(result.dikrs[7].name).toBe('Mon dikr personnel spécial');
    expect(result.dikrs[7].durationMs).toBe(2500);

    // Second run is a no-op
    const secondRun = migrateV1ToV2(result.dikrs, AUTHENTIC_ADHKARS, storage);
    expect(secondRun.migrated).toBe(false);
  });

  it('saves, loads and clears daily reading progress for the matching date only', () => {
    const storage = createMemoryStorage();
    const now = new Date(2026, 4, 10, 9, 0, 0).getTime();
    const dateKey = getTodayDateKey(now);
    expect(dateKey).toBe('2026-05-10');

    const prog: ReadingRoutineProgress = {
      dateKey,
      category: 'after_prayer',
      currentIndex: 2,
      remainingById: { 'prayer-istighfar-salam': 0 },
      startedAt: now,
      completed: false,
    };

    saveReadingProgress(prog, storage);
    expect(loadReadingProgress('after_prayer', now, storage)).toEqual(prog);

    // Next day returns null
    const tomorrow = now + 24 * 60 * 60 * 1000;
    expect(loadReadingProgress('after_prayer', tomorrow, storage)).toBeNull();

    clearReadingProgress('after_prayer', now, storage);
    expect(loadReadingProgress('after_prayer', now, storage)).toBeNull();
  });
});
