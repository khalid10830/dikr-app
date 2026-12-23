import { describe, it, expect } from 'vitest';
import {
  DAY_MS,
  advanceHifdhProgress,
  chunkSegmentsForCloze,
  generateClozeExercise,
  generateReorderExercise,
  getDueHifdhItems,
  getHifdhSegments,
  getHifdhSummaryStats,
} from '../hifdh';
import { AUTHENTIC_ADHKARS } from '../../data/adhkars';
import { normalizeArabic, tokenizeArabicSegment } from '../arabic';
import type { DikrItem, HifdhProgressMap } from '../../types';

describe('hifdh engine & SRS', () => {
  it('generates valid Cloze exercises for easy (~30%) and medium (~60%) with guaranteed answer chips', () => {
    const sayyid = AUTHENTIC_ADHKARS.find(d => d.id === 'sayyid-al-istighfar')!;
    const easy = generateClozeExercise(sayyid.segments, 'easy', undefined, () => 0.42);
    const medium = generateClozeExercise(sayyid.segments, 'medium', undefined, () => 0.42);

    expect(easy.blanks.length).toBeGreaterThan(0);
    expect(medium.blanks.length).toBeGreaterThan(easy.blanks.length);

    // Every blank expected word must be present in choices
    for (const exercise of [easy, medium]) {
      const choiceTexts = exercise.choices.map(c => normalizeArabic(c.text));
      for (const blank of exercise.blanks) {
        expect(choiceTexts).toContain(normalizeArabic(blank.expected));
      }
      // Choices include distractors as well
      expect(exercise.choices.length).toBeGreaterThan(exercise.blanks.length);
    }

    // Edge case: 1-word dhikr (e.g. Ghufranak) still works cleanly
    const singleWord = generateClozeExercise(
      [{ ar: 'غُفْرَانَكَ', translit: 'Ghufranak', fr: 'Pardon', en: 'Forgiveness' }],
      'easy'
    );
    expect(singleWord.blanks).toHaveLength(1);
    expect(singleWord.choices.length).toBeGreaterThanOrEqual(2);
  });

  it('generates segment-based Reorder for multi-segment adhkars and word-based Reorder for short ones', () => {
    const longDhikr = AUTHENTIC_ADHKARS.find(d => d.id === 'sayyid-al-istighfar')!;
    const longReorder = generateReorderExercise(longDhikr.segments, () => 0.25);
    expect(longReorder.mode).toBe('segments');
    expect(longReorder.items).toHaveLength(longDhikr.segments.length);
    expect(longReorder.expectedOrder).toEqual(longDhikr.segments.map(s => s.ar));

    const shortDhikr = AUTHENTIC_ADHKARS.find(d => d.id === 'hawqalah')!;
    const shortReorder = generateReorderExercise(shortDhikr.segments, () => 0.25);
    expect(shortReorder.mode).toBe('words');
    expect(shortReorder.items.length).toBeGreaterThan(1);
    // Shuffled order must not be identical to expected order
    expect(shortReorder.items.map(i => i.text)).not.toEqual(shortReorder.expectedOrder);
  });

  it('auto-segments custom dikrs cleanly', () => {
    const customDikrs: DikrItem[] = [
      {
        id: 'c1',
        name: 'اللهم بارك لنا في رجب وشعبان وبلغنا رمضان يا كريم',
        durationMs: null,
      },
    ];
    const segs = getHifdhSegments('custom:c1', AUTHENTIC_ADHKARS, customDikrs);
    expect(segs.length).toBeGreaterThanOrEqual(2);
  });

  it('progresses linearly through levels 1 -> 2a -> 2b -> 3 -> 4 and promotes to level 5 via SRS intervals', () => {
    const t0 = 1700000000000;
    const id = 'sayyid-al-istighfar';

    // Level 1 -> Level 2a (subStep 0)
    let p = advanceHifdhProgress(undefined, id, { passed: true }, t0);
    expect(p.level).toBe(2);
    expect(p.subStep).toBe(0);

    // Level 2a -> Level 2b (subStep 1)
    p = advanceHifdhProgress(p, id, { passed: true }, t0 + 1000);
    expect(p.level).toBe(2);
    expect(p.subStep).toBe(1);

    // Level 2b -> Level 3
    p = advanceHifdhProgress(p, id, { passed: true }, t0 + 2000);
    expect(p.level).toBe(3);
    expect(p.subStep).toBe(0);

    // Level 3 -> Level 4
    p = advanceHifdhProgress(p, id, { passed: true }, t0 + 3000);
    expect(p.level).toBe(4);
    expect(p.intervalDays).toBe(0);

    // Level 4 first fluent recall -> interval 1d (still Level 4)
    p = advanceHifdhProgress(p, id, { quality: 'fluent' }, t0 + 4000);
    expect(p.level).toBe(4);
    expect(p.intervalDays).toBe(1);
    expect(p.nextReviewAt).toBe(t0 + 4000 + DAY_MS);

    // Spaced review #1 (after 1d) fluent -> interval 3d (still Level 4, consecutiveFluentReviews = 1)
    const t1 = p.nextReviewAt;
    p = advanceHifdhProgress(p, id, { quality: 'fluent' }, t1);
    expect(p.level).toBe(4);
    expect(p.intervalDays).toBe(3);
    expect(p.consecutiveFluentReviews).toBe(1);

    // Spaced review #2 (after 3d) fluent -> interval 7d -> PROMOTED TO LEVEL 5 (Mastered)!
    const t2 = p.nextReviewAt;
    p = advanceHifdhProgress(p, id, { quality: 'fluent' }, t2);
    expect(p.level).toBe(5);
    expect(p.intervalDays).toBe(7);
    expect(p.consecutiveFluentReviews).toBe(2);

    // Spaced review #3 fluent -> 21d -> 45d
    p = advanceHifdhProgress(p, id, { quality: 'fluent' }, p.nextReviewAt);
    expect(p.level).toBe(5);
    expect(p.intervalDays).toBe(21);

    p = advanceHifdhProgress(p, id, { quality: 'fluent' }, p.nextReviewAt);
    expect(p.level).toBe(5);
    expect(p.intervalDays).toBe(45);

    // Hesitant at Level 5 keeps Level 5 but resets interval to 1d
    p = advanceHifdhProgress(p, id, { quality: 'hesitant' }, p.nextReviewAt);
    expect(p.level).toBe(5);
    expect(p.intervalDays).toBe(1);

    // Hard at Level 5 drops to Level 4 priority review with 1d interval
    p = advanceHifdhProgress(p, id, { quality: 'hard' }, p.nextReviewAt);
    expect(p.level).toBe(4);
    expect(p.intervalDays).toBe(1);
  });

  it('returns due SRS items and accurate summary statistics', () => {
    const now = 1700000000000;
    const progressMap: HifdhProgressMap = {
      'ayat-al-kursi': {
        targetId: 'ayat-al-kursi',
        level: 5,
        subStep: 0,
        lastPracticedAt: now - 10 * DAY_MS,
        nextReviewAt: now - DAY_MS, // due
        intervalDays: 7,
        consecutiveFluentReviews: 2,
        totalExercises: 8,
      },
      'sayyid-al-istighfar': {
        targetId: 'sayyid-al-istighfar',
        level: 4,
        subStep: 0,
        lastPracticedAt: now - DAY_MS,
        nextReviewAt: now + 2 * DAY_MS, // not due yet
        intervalDays: 3,
        consecutiveFluentReviews: 1,
        totalExercises: 5,
      },
      hawqalah: {
        targetId: 'hawqalah',
        level: 2,
        subStep: 0,
        lastPracticedAt: now,
        nextReviewAt: now, // level < 4, not SRS due
        intervalDays: 0,
        consecutiveFluentReviews: 0,
        totalExercises: 1,
      },
    };

    const due = getDueHifdhItems(progressMap, now);
    expect(due.map(d => d.targetId)).toEqual(['ayat-al-kursi']);

    const stats = getHifdhSummaryStats(progressMap, AUTHENTIC_ADHKARS, now);
    expect(stats.masteredCount).toBe(1);
    expect(stats.inProgressCount).toBe(2);
    expect(stats.dueCount).toBe(1);
    expect(stats.byCategory.morning.mastered).toBe(1);
    expect(stats.byCategory.morning.inProgress).toBe(1);
  });

  it('chunks long adhkars into balanced Cloze rounds without losing words while keeping short ones in 1 round', () => {
    const shortDhikr = AUTHENTIC_ADHKARS.find(d => d.id === 'hawqalah')!;
    expect(chunkSegmentsForCloze(shortDhikr.segments)).toEqual([shortDhikr.segments]);

    const kursi = AUTHENTIC_ADHKARS.find(d => d.id === 'ayat-al-kursi')!;
    const kursiChunks = chunkSegmentsForCloze(kursi.segments);
    expect(kursiChunks.length).toBeGreaterThanOrEqual(3);
    expect(kursiChunks.flat()).toEqual(kursi.segments);
    for (const chunk of kursiChunks) {
      const wordCount = chunk.reduce((acc, s) => acc + tokenizeArabicSegment(s.ar).length, 0);
      expect(wordCount).toBeLessThanOrEqual(16);
    }

    const baqarah = AUTHENTIC_ADHKARS.find(d => d.id === 'sleep-baqarah-last-two')!;
    const baqarahChunks = chunkSegmentsForCloze(baqarah.segments);
    expect(baqarahChunks.length).toBeGreaterThanOrEqual(5);
    const allWordsOriginal = baqarah.segments.flatMap(s => tokenizeArabicSegment(s.ar));
    const allWordsChunked = baqarahChunks.flat().flatMap(s => tokenizeArabicSegment(s.ar));
    expect(allWordsChunked).toEqual(allWordsOriginal);
  });

  it('filters out orphaned custom:* Hifdh entries when customDikrs is provided', () => {
    const now = 1700000000000;
    const progressMap: HifdhProgressMap = {
      'ayat-al-kursi': {
        targetId: 'ayat-al-kursi',
        level: 4,
        subStep: 0,
        lastPracticedAt: now - 2 * DAY_MS,
        nextReviewAt: now - DAY_MS,
        intervalDays: 1,
        consecutiveFluentReviews: 0,
        totalExercises: 4,
      },
      'custom:deleted-id': {
        targetId: 'custom:deleted-id',
        level: 5,
        subStep: 0,
        lastPracticedAt: now - 2 * DAY_MS,
        nextReviewAt: now - DAY_MS,
        intervalDays: 7,
        consecutiveFluentReviews: 2,
        totalExercises: 7,
      },
      'custom:active-id': {
        targetId: 'custom:active-id',
        level: 4,
        subStep: 0,
        lastPracticedAt: now - 2 * DAY_MS,
        nextReviewAt: now - DAY_MS,
        intervalDays: 1,
        consecutiveFluentReviews: 0,
        totalExercises: 4,
      },
    };
    const activeDikrs: DikrItem[] = [
      { id: 'active-id', name: 'Mon dikr actif', durationMs: null },
    ];

    const due = getDueHifdhItems(progressMap, now, activeDikrs);
    expect(due.map(d => d.targetId).sort()).toEqual(['ayat-al-kursi', 'custom:active-id']);

    const stats = getHifdhSummaryStats(progressMap, AUTHENTIC_ADHKARS, now, activeDikrs);
    expect(stats.dueCount).toBe(2);
    expect(stats.masteredCount).toBe(0);
    expect(stats.inProgressCount).toBe(2);
  });
});
