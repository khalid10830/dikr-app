const ARABIC_HARAKAT_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const PUNCTUATION_REGEX = /[،؛؟.,!?:;«»"'()[\]﴿﴾\-–—/\\]/g;

/**
 * Removes Arabic diacritics (harakat/tashkeel), Quranic annotation marks, and tatweel.
 */
export function stripHarakat(text: string): string {
  return text.replace(ARABIC_HARAKAT_REGEX, '');
}

/**
 * Normalizes Arabic text for diacritic-insensitive search and v1->v2 template matching.
 * - Strips harakat and tatweel
 * - Normalizes Alif variants (أ إ آ ٱ -> ا)
 * - Normalizes Alif Maqsura (ى -> ي) and Ta Marbuta (ة -> ه)
 * - Normalizes Hamza carriers (ؤ -> و, ئ -> ي)
 * - Strips punctuation and collapses whitespace
 */
export function normalizeArabic(text: string): string {
  return stripHarakat(text)
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(PUNCTUATION_REGEX, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Tokenizes an Arabic (or Latin) segment into words while keeping harakat attached to each word.
 */
export function tokenizeArabicSegment(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter(token => token.length > 0);
}

/**
 * Automatically splits a custom dhikr into balanced segments of 4-6 words
 * for progressive Hifdh practice. Respects natural line breaks and punctuation first.
 */
export function autoSegmentText(text: string): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];

  // Split by newlines or strong punctuation boundaries first
  const rawClauses = cleaned
    .split(/[\n،,؛;.!?]+/)
    .map(part => part.trim())
    .filter(Boolean);

  const segments: string[] = [];

  for (const clause of rawClauses) {
    const words = tokenizeArabicSegment(clause);
    if (words.length <= 6) {
      if (words.length > 0) {
        segments.push(words.join(' '));
      }
      continue;
    }

    // Divide long clause into balanced chunks of 4-6 words
    const targetChunkCount = Math.ceil(words.length / 5);
    const baseSize = Math.floor(words.length / targetChunkCount);
    const remainder = words.length % targetChunkCount;

    let offset = 0;
    for (let i = 0; i < targetChunkCount; i++) {
      const size = baseSize + (i < remainder ? 1 : 0);
      segments.push(words.slice(offset, offset + size).join(' '));
      offset += size;
    }
  }

  return segments;
}

/**
 * Checks whether a text contains Arabic script characters.
 */
export function containsArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}
