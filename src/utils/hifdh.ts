import type {
  AdhkarCategory,
  AdhkarSegment,
  AuthenticDikr,
  DikrItem,
  HifdhLevel,
  HifdhProgress,
  HifdhProgressMap,
  HifdhQuality,
  Language,
} from '../types';
import { autoSegmentText, normalizeArabic, tokenizeArabicSegment } from './arabic';

export const DAY_MS = 24 * 60 * 60 * 1000;
export const SRS_INTERVALS = [1, 3, 7, 21, 45] as const;

export const ARABIC_DHIKR_DISTRACTORS: readonly string[] = [
  'اللَّهُمَّ',
  'سُبْحَانَ',
  'الْحَمْدُ',
  'بِسْمِ',
  'أَعُوذُ',
  'رَبِّ',
  'شَرِّ',
  'الْحَيُّ',
  'الْقَيُّومُ',
  'الْعَظِيمُ',
  'الْكَرِيمِ',
  'السَّمَاوَاتِ',
  'الْأَرْضِ',
  'بِرَحْمَتِكَ',
  'وَبِحَمْدِهِ',
  'الْعَفْوَ',
  'الْعَافِيَةَ',
  'فَاغْفِرْ',
  'وَأَتُوبُ',
  'قَدِيرٌ',
  'الْمُلْكُ',
  'الْعَرْشِ',
  'مُحَمَّدٍ',
  'دِينِكَ',
  'النُّشُورُ',
  'السَّلَامُ',
];

export interface HifdhTarget {
  targetId: string;
  title: string;
  arabic: string;
  isQuran: boolean;
  isCustom: boolean;
  recommendedCount: number;
  authenticDikr?: AuthenticDikr;
  customDikr?: DikrItem;
  segments: AdhkarSegment[];
}

export interface ClozeToken {
  index: number;
  text: string;
  isBlank: boolean;
  blankIndex?: number;
}

export interface ClozeBlank {
  blankIndex: number;
  tokenIndex: number;
  expected: string;
}

export interface ClozeChoice {
  id: string;
  text: string;
  isDistractor: boolean;
}

export interface ClozeExercise {
  tokens: ClozeToken[];
  blanks: ClozeBlank[];
  choices: ClozeChoice[];
  difficulty: 'easy' | 'medium';
}

export interface ReorderItem {
  id: string;
  text: string;
  correctIndex: number;
}

export interface ReorderExercise {
  mode: 'segments' | 'words';
  items: ReorderItem[];
  expectedOrder: string[];
}

export interface HifdhSummaryStats {
  inProgressCount: number;
  masteredCount: number;
  dueCount: number;
  byCategory: Record<AdhkarCategory, { total: number; mastered: number; inProgress: number }>;
}

function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getHifdhSegments(
  targetId: string,
  library: AuthenticDikr[],
  customDikrs: DikrItem[]
): AdhkarSegment[] {
  if (targetId.startsWith('custom:')) {
    const customId = targetId.slice('custom:'.length);
    const custom = customDikrs.find(d => d.id === customId);
    if (!custom) return [];
    const sourceText = custom.arabicText || custom.name;
    return autoSegmentText(sourceText).map(seg => ({
      ar: seg,
      translit: '',
      fr: '',
      en: '',
    }));
  }

  const authentic = library.find(item => item.id === targetId);
  if (!authentic) return [];
  return authentic.segments;
}

export function resolveHifdhTarget(
  targetId: string,
  lang: Language,
  library: AuthenticDikr[],
  customDikrs: DikrItem[]
): HifdhTarget | null {
  if (targetId.startsWith('custom:')) {
    const customId = targetId.slice('custom:'.length);
    const custom = customDikrs.find(d => d.id === customId);
    if (!custom) return null;
    const segments = getHifdhSegments(targetId, library, customDikrs);
    return {
      targetId,
      title: custom.name,
      arabic: custom.arabicText || custom.name,
      isQuran: false,
      isCustom: true,
      recommendedCount: custom.recommendedCount ?? 33,
      customDikr: custom,
      segments,
    };
  }

  const authentic = library.find(item => item.id === targetId);
  if (!authentic) return null;

  return {
    targetId,
    title: authentic.title[lang],
    arabic: authentic.arabic,
    isQuran: Boolean(authentic.isQuran),
    isCustom: false,
    recommendedCount: authentic.recommendedCount,
    authenticDikr: authentic,
    segments: authentic.segments,
  };
}

export function chunkSegmentsForCloze(
  segments: AdhkarSegment[],
  maxWordsPerChunk: number = 16
): AdhkarSegment[][] {
  if (segments.length === 0) return [];
  if (segments.length === 1) return [segments];

  const totalWords = segments.reduce(
    (sum, seg) => sum + tokenizeArabicSegment(seg.ar).length,
    0
  );
  if (totalWords <= maxWordsPerChunk) {
    return [segments];
  }

  const chunks: AdhkarSegment[][] = [];
  let currentChunk: AdhkarSegment[] = [];
  let currentWordCount = 0;

  for (const seg of segments) {
    const segWordCount = tokenizeArabicSegment(seg.ar).length;
    if (currentChunk.length > 0 && currentWordCount + segWordCount > maxWordsPerChunk) {
      chunks.push(currentChunk);
      currentChunk = [seg];
      currentWordCount = segWordCount;
    } else {
      currentChunk.push(seg);
      currentWordCount += segWordCount;
    }
  }

  if (currentChunk.length > 0) {
    chunks.push(currentChunk);
  }

  return chunks;
}

export function generateClozeExercise(
  segments: AdhkarSegment[],
  difficulty: 'easy' | 'medium',
  distractorPool: readonly string[] = ARABIC_DHIKR_DISTRACTORS,
  rng: () => number = Math.random
): ClozeExercise {
  const words = segments.flatMap(seg => tokenizeArabicSegment(seg.ar));
  if (words.length === 0) {
    return { tokens: [], blanks: [], choices: [], difficulty };
  }

  const ratio = difficulty === 'easy' ? 0.3 : 0.6;
  const maxBlanks = words.length === 1 ? 1 : Math.max(1, words.length - 1);
  const targetBlanks = Math.max(1, Math.min(maxBlanks, Math.round(words.length * ratio)));

  // Score candidate indices so meaningful words are preferred, shuffled for variety
  const allIndices = words.map((_, i) => i);
  const shuffledIndices = shuffleArray(allIndices, rng);
  const selectedSet = new Set<number>();

  if (difficulty === 'easy' && words.length >= 3) {
    // Pass 1: pick non-adjacent meaningful words first
    for (const idx of shuffledIndices) {
      if (selectedSet.size >= targetBlanks) break;
      if (selectedSet.has(idx - 1) || selectedSet.has(idx + 1)) continue;
      if (normalizeArabic(words[idx]).length >= 2) {
        selectedSet.add(idx);
      }
    }
    // Pass 2: fill any remaining slots non-adjacently
    for (const idx of shuffledIndices) {
      if (selectedSet.size >= targetBlanks) break;
      if (selectedSet.has(idx) || selectedSet.has(idx - 1) || selectedSet.has(idx + 1)) continue;
      selectedSet.add(idx);
    }
  }

  // Final pass: fill up to targetBlanks
  for (const idx of shuffledIndices) {
    if (selectedSet.size >= targetBlanks) break;
    selectedSet.add(idx);
  }

  const sortedBlankIndices = Array.from(selectedSet).sort((a, b) => a - b);
  const blankIndexByToken = new Map<number, number>();
  const blanks: ClozeBlank[] = sortedBlankIndices.map((tokenIdx, blankIdx) => {
    blankIndexByToken.set(tokenIdx, blankIdx);
    return {
      blankIndex: blankIdx,
      tokenIndex: tokenIdx,
      expected: words[tokenIdx],
    };
  });

  const tokens: ClozeToken[] = words.map((text, index) => {
    const blankIndex = blankIndexByToken.get(index);
    return {
      index,
      text,
      isBlank: blankIndex !== undefined,
      blankIndex,
    };
  });

  // Build choice chips: one chip per blank + credible distractors
  const expectedNormalized = new Set(blanks.map(b => normalizeArabic(b.expected)));
  const distractorCandidates = [
    ...words.filter((_, idx) => !selectedSet.has(idx)),
    ...distractorPool,
  ].filter(w => {
    const norm = normalizeArabic(w);
    return norm.length >= 2 && !expectedNormalized.has(norm);
  });

  const uniqueDistractors: string[] = [];
  const seenDistractorNorm = new Set<string>();
  for (const candidate of shuffleArray(distractorCandidates, rng)) {
    const norm = normalizeArabic(candidate);
    if (!seenDistractorNorm.has(norm)) {
      seenDistractorNorm.add(norm);
      uniqueDistractors.push(candidate);
    }
    if (uniqueDistractors.length >= 3) break;
  }

  const rawChoices: ClozeChoice[] = [
    ...blanks.map((b, i) => ({
      id: `ans-${i}`,
      text: b.expected,
      isDistractor: false,
    })),
    ...uniqueDistractors.map((text, i) => ({
      id: `dist-${i}`,
      text,
      isDistractor: true,
    })),
  ];

  return {
    tokens,
    blanks,
    choices: shuffleArray(rawChoices, rng),
    difficulty,
  };
}

export function generateReorderExercise(
  segments: AdhkarSegment[],
  rng: () => number = Math.random
): ReorderExercise {
  if (segments.length === 0) {
    return { mode: 'segments', items: [], expectedOrder: [] };
  }

  let mode: 'segments' | 'words' = 'segments';
  let orderedPieces: string[];

  if (segments.length >= 3) {
    mode = 'segments';
    orderedPieces = segments.map(s => s.ar.trim()).filter(Boolean);
  } else {
    mode = 'words';
    const words = segments.flatMap(s => tokenizeArabicSegment(s.ar));
    if (words.length <= 8) {
      orderedPieces = words;
    } else {
      // Group into 4-5 balanced word-chunks for comfortable mobile tapping
      const chunkCount = Math.min(5, Math.ceil(words.length / 2));
      const baseSize = Math.floor(words.length / chunkCount);
      const remainder = words.length % chunkCount;
      orderedPieces = [];
      let offset = 0;
      for (let i = 0; i < chunkCount; i++) {
        const size = baseSize + (i < remainder ? 1 : 0);
        orderedPieces.push(words.slice(offset, offset + size).join(' '));
        offset += size;
      }
    }
  }

  const baseItems: ReorderItem[] = orderedPieces.map((text, correctIndex) => ({
    id: `piece-${correctIndex}`,
    text,
    correctIndex,
  }));

  let shuffled = shuffleArray(baseItems, rng);
  // Ensure the shuffled order is genuinely scrambled when at least 2 distinct pieces exist
  if (
    shuffled.length >= 2 &&
    shuffled.every((item, idx) => item.text === orderedPieces[idx])
  ) {
    const firstDiff = shuffled.findIndex(item => item.text !== shuffled[0].text);
    if (firstDiff > 0) {
      shuffled = [...shuffled];
      [shuffled[0], shuffled[firstDiff]] = [shuffled[firstDiff], shuffled[0]];
    }
  }

  return {
    mode,
    items: shuffled,
    expectedOrder: orderedPieces,
  };
}

export function createInitialHifdhProgress(
  targetId: string,
  now: number = Date.now()
): HifdhProgress {
  return {
    targetId,
    level: 1,
    subStep: 0,
    lastPracticedAt: now,
    nextReviewAt: now,
    intervalDays: 0,
    consecutiveFluentReviews: 0,
    totalExercises: 0,
  };
}

export function advanceHifdhProgress(
  current: HifdhProgress | undefined,
  targetId: string,
  outcome: { passed?: boolean; quality?: HifdhQuality },
  now: number = Date.now()
): HifdhProgress {
  const base = current ?? createInitialHifdhProgress(targetId, now);
  const nextExercises = base.totalExercises + 1;

  // Guided linear progression for Levels 1 -> 2a -> 2b -> 3 -> 4
  if (base.level <= 1) {
    if (outcome.passed === false) {
      return { ...base, lastPracticedAt: now, totalExercises: nextExercises };
    }
    return {
      ...base,
      level: 2,
      subStep: 0,
      lastPracticedAt: now,
      nextReviewAt: now,
      totalExercises: nextExercises,
    };
  }

  if (base.level === 2) {
    if (outcome.passed === false) {
      return { ...base, lastPracticedAt: now, totalExercises: nextExercises };
    }
    if (base.subStep === 0) {
      return {
        ...base,
        level: 2,
        subStep: 1,
        lastPracticedAt: now,
        nextReviewAt: now,
        totalExercises: nextExercises,
      };
    }
    return {
      ...base,
      level: 3,
      subStep: 0,
      lastPracticedAt: now,
      nextReviewAt: now,
      totalExercises: nextExercises,
    };
  }

  if (base.level === 3) {
    if (outcome.passed === false) {
      return { ...base, lastPracticedAt: now, totalExercises: nextExercises };
    }
    return {
      ...base,
      level: 4,
      subStep: 0,
      intervalDays: 0,
      lastPracticedAt: now,
      nextReviewAt: now,
      totalExercises: nextExercises,
    };
  }

  // Levels 4 & 5: Spaced Repetition Scheduler (simplified SM-2)
  const quality: HifdhQuality =
    outcome.quality ?? (outcome.passed === false ? 'hard' : 'fluent');

  if (quality === 'fluent') {
    let nextInterval: number;
    if (base.intervalDays < 1) {
      nextInterval = SRS_INTERVALS[0]; // 1 day
    } else {
      const nextStep = SRS_INTERVALS.find(days => days > base.intervalDays);
      nextInterval = nextStep ?? SRS_INTERVALS[SRS_INTERVALS.length - 1];
    }

    // Count spaced reviews (reviews graduating to >= 3 days interval)
    const nextFluentCount =
      nextInterval >= 3 ? base.consecutiveFluentReviews + 1 : base.consecutiveFluentReviews;

    const nextLevel: HifdhLevel =
      base.level === 5 || nextFluentCount >= 2 ? 5 : 4;

    return {
      ...base,
      level: nextLevel,
      subStep: 0,
      intervalDays: nextInterval,
      consecutiveFluentReviews: nextFluentCount,
      lastPracticedAt: now,
      nextReviewAt: now + nextInterval * DAY_MS,
      totalExercises: nextExercises,
    };
  }

  if (quality === 'hesitant') {
    return {
      ...base,
      level: base.level, // Keep acquired level
      subStep: 0,
      intervalDays: 1,
      consecutiveFluentReviews: 0,
      lastPracticedAt: now,
      nextReviewAt: now + DAY_MS,
      totalExercises: nextExercises,
    };
  }

  // quality === 'hard': reset interval to 1 day; if already Level 5, return to Level 4 priority review
  return {
    ...base,
    level: base.level === 5 ? 4 : base.level,
    subStep: 0,
    intervalDays: 1,
    consecutiveFluentReviews: 0,
    lastPracticedAt: now,
    nextReviewAt: now + DAY_MS,
    totalExercises: nextExercises,
  };
}

function isValidHifdhTarget(targetId: string, customDikrs?: DikrItem[]): boolean {
  if (!customDikrs || !targetId.startsWith('custom:')) return true;
  const customId = targetId.slice('custom:'.length);
  return customDikrs.some(d => d.id === customId);
}

export function getDueHifdhItems(
  progressMap: HifdhProgressMap,
  now: number = Date.now(),
  customDikrs?: DikrItem[]
): HifdhProgress[] {
  return Object.values(progressMap)
    .filter(
      item =>
        item.level >= 4 &&
        item.nextReviewAt <= now &&
        isValidHifdhTarget(item.targetId, customDikrs)
    )
    .sort((a, b) => a.nextReviewAt - b.nextReviewAt);
}

export function getHifdhSummaryStats(
  progressMap: HifdhProgressMap,
  library: AuthenticDikr[],
  now: number = Date.now(),
  customDikrs?: DikrItem[]
): HifdhSummaryStats {
  const allEntries = Object.values(progressMap).filter(p =>
    isValidHifdhTarget(p.targetId, customDikrs)
  );
  const masteredCount = allEntries.filter(p => p.level === 5).length;
  const inProgressCount = allEntries.filter(p => p.level >= 1 && p.level < 5).length;
  const dueCount = getDueHifdhItems(progressMap, now, customDikrs).length;

  const categories: AdhkarCategory[] = [
    'morning',
    'evening',
    'after_prayer',
    'sleep',
    'general',
    'protection',
  ];

  const byCategory = {} as Record<
    AdhkarCategory,
    { total: number; mastered: number; inProgress: number }
  >;

  for (const cat of categories) {
    const items = library.filter(item => item.categories.includes(cat));
    let catMastered = 0;
    let catInProgress = 0;
    for (const item of items) {
      const p = progressMap[item.id];
      if (!p || p.level === 0) continue;
      if (p.level === 5) catMastered++;
      else catInProgress++;
    }
    byCategory[cat] = {
      total: items.length,
      mastered: catMastered,
      inProgress: catInProgress,
    };
  }

  return {
    inProgressCount,
    masteredCount,
    dueCount,
    byCategory,
  };
}
