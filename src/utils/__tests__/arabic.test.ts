import { describe, it, expect } from 'vitest';
import {
  stripHarakat,
  normalizeArabic,
  tokenizeArabicSegment,
  autoSegmentText,
  containsArabic,
} from '../arabic';

describe('arabic utils', () => {
  it('strips Arabic harakat, shadda, sukun, tanwin, and tatweel', () => {
    const vocalized = 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ';
    expect(stripHarakat(vocalized)).toBe('سبحان الله وبحمده، سبحان الله العظيم');
    expect(stripHarakat('اللـــه')).toBe('الله');
  });

  it('normalizes alif variants, alif maqsura, ta marbuta, and punctuation', () => {
    expect(normalizeArabic('أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ')).toBe(
      normalizeArabic('استغفر الله واتوب اليه')
    );
    expect(normalizeArabic('إِنَّ رَحْمَتَكَ عَلَى كُلِّ شَيْءٍ')).toBe(
      normalizeArabic('ان رحمتك علي كل شيء')
    );
    expect(normalizeArabic('رَحْمَةٌ')).toBe('رحمه');
    expect(normalizeArabic('لا إله إلا الله، وحده!')).toBe('لا اله الا الله وحده');
  });

  it('tokenizes Arabic segments while preserving harakat on each word', () => {
    const tokens = tokenizeArabicSegment('  سُبْحَانَ   اللَّهِ   وَبِحَمْدِهِ  ');
    expect(tokens).toEqual(['سُبْحَانَ', 'اللَّهِ', 'وَبِحَمْدِهِ']);
  });

  it('auto-segments custom text into balanced 4-6 word segments', () => {
    expect(autoSegmentText('')).toEqual([]);
    expect(autoSegmentText('سُبْحَانَ اللَّهِ')).toEqual(['سُبْحَانَ اللَّهِ']);

    const longText =
      'اللهم إني أسألك الهدى والتقى والعفاف والغنى والفوز بالجنة والنجاة من النار يا أرحم الراحمين';
    const segs = autoSegmentText(longText);
    expect(segs.length).toBeGreaterThanOrEqual(2);
    for (const seg of segs) {
      const count = tokenizeArabicSegment(seg).length;
      expect(count).toBeGreaterThanOrEqual(3);
      expect(count).toBeLessThanOrEqual(6);
    }

    const withCommas = 'سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر';
    expect(autoSegmentText(withCommas)).toEqual([
      'سبحان الله',
      'والحمد لله',
      'ولا إله إلا الله',
      'والله أكبر',
    ]);
  });

  it('detects Arabic script characters', () => {
    expect(containsArabic('سبحان الله')).toBe(true);
    expect(containsArabic('SubhanAllah')).toBe(false);
  });
});
