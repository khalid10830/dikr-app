import { describe, it, expect } from 'vitest';
import { AUTHENTIC_ADHKARS, getAdhkarCountForCategory, getAdhkarsByCategory } from '../adhkars';
import { normalizeArabic } from '../../utils/arabic';
import { dikrTemplates } from '../../i18n';
import type { AdhkarCategory } from '../../types';

describe('authentic adhkars corpus integrity', () => {
  it('contains 40 to 46 essential adhkars with strictly unique IDs', () => {
    expect(AUTHENTIC_ADHKARS.length).toBeGreaterThanOrEqual(40);
    expect(AUTHENTIC_ADHKARS.length).toBeLessThanOrEqual(46);

    const ids = AUTHENTIC_ADHKARS.map(d => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('covers all 6 categories with non-empty authentic entries', () => {
    const categories: AdhkarCategory[] = [
      'morning',
      'evening',
      'after_prayer',
      'sleep',
      'general',
      'protection',
    ];
    for (const cat of categories) {
      expect(getAdhkarsByCategory(cat).length).toBeGreaterThanOrEqual(6);
    }
  });

  it('has complete non-empty titles, vocalized Arabic, transliterations, translations, sources, virtues, and coherent segments', () => {
    for (const item of AUTHENTIC_ADHKARS) {
      expect(item.id.trim().length, `${item.id} id`).toBeGreaterThan(0);
      expect(item.categories.length, `${item.id} categories`).toBeGreaterThan(0);
      expect(['quran', 'sahih', 'hasan']).toContain(item.authenticity);

      expect(item.title.fr.trim().length, `${item.id} title.fr`).toBeGreaterThan(0);
      expect(item.title.en.trim().length, `${item.id} title.en`).toBeGreaterThan(0);
      expect(item.title.ar.trim().length, `${item.id} title.ar`).toBeGreaterThan(0);

      expect(item.arabic.trim().length, `${item.id} arabic`).toBeGreaterThan(0);
      expect(item.transliteration.trim().length, `${item.id} transliteration`).toBeGreaterThan(0);
      expect(item.translation.fr.trim().length, `${item.id} translation.fr`).toBeGreaterThan(0);
      expect(item.translation.en.trim().length, `${item.id} translation.en`).toBeGreaterThan(0);

      expect(item.source.fr.trim().length, `${item.id} source.fr`).toBeGreaterThan(0);
      expect(item.source.en.trim().length, `${item.id} source.en`).toBeGreaterThan(0);
      expect(item.source.ar.trim().length, `${item.id} source.ar`).toBeGreaterThan(0);

      expect(item.recommendedCount, `${item.id} recommendedCount`).toBeGreaterThan(0);
      expect(item.segments.length, `${item.id} segments`).toBeGreaterThan(0);

      for (const seg of item.segments) {
        expect(seg.ar.trim().length, `${item.id} segment.ar`).toBeGreaterThan(0);
        expect(seg.translit.trim().length, `${item.id} segment.translit`).toBeGreaterThan(0);
        expect(seg.fr.trim().length, `${item.id} segment.fr`).toBeGreaterThan(0);
        expect(seg.en.trim().length, `${item.id} segment.en`).toBeGreaterThan(0);
      }

      // Coherence between full arabic text and joined segments
      const joinedSegments = item.segments.map(s => s.ar).join(' ');
      expect(
        normalizeArabic(joinedSegments),
        `segments coherence for ${item.id}`
      ).toBe(normalizeArabic(item.arabic));
    }
  });

  it('matches all 7 legacy v1 templates via Arabic normalization', () => {
    const libraryNormalized = new Set(AUTHENTIC_ADHKARS.map(d => normalizeArabic(d.arabic)));
    for (const tpl of dikrTemplates.fr) {
      expect(libraryNormalized.has(normalizeArabic(tpl)), `Missing v1 template: ${tpl}`).toBe(true);
    }
  });

  it('applies exact category-specific repetition counts (e.g. 3 Qul & Takbir)', () => {
    const ikhlas = AUTHENTIC_ADHKARS.find(d => d.id === 'surah-al-ikhlas')!;
    expect(getAdhkarCountForCategory(ikhlas, 'morning')).toBe(3);
    expect(getAdhkarCountForCategory(ikhlas, 'evening')).toBe(3);
    expect(getAdhkarCountForCategory(ikhlas, 'sleep')).toBe(3);
    expect(getAdhkarCountForCategory(ikhlas, 'after_prayer')).toBe(1);

    const takbir = AUTHENTIC_ADHKARS.find(d => d.id === 'prayer-allahu-akbar-33')!;
    expect(getAdhkarCountForCategory(takbir, 'after_prayer')).toBe(33);
    expect(getAdhkarCountForCategory(takbir, 'sleep')).toBe(34);
  });

  it('strictly excludes weak narrations (such as HasbiyAllahu 7x Abu Dawud 5081)', () => {
    const allTexts = AUTHENTIC_ADHKARS.map(d => `${d.id} ${d.source.fr} ${normalizeArabic(d.arabic)}`).join('\n');
    expect(allTexts).not.toContain('5081');
    expect(allTexts).not.toContain('5096');
    expect(allTexts).not.toContain('حسبي الله لا اله الا هو عليه توكلت');
  });

  it('orders sequential reading routines according to canonical Sunnah order', () => {
    const afterPrayerIds = getAdhkarsByCategory('after_prayer').map(d => d.id);
    expect(afterPrayerIds[0]).toBe('prayer-istighfar-salam');
    expect(afterPrayerIds[1]).toBe('prayer-la-mania');
    const takbirIdx = afterPrayerIds.indexOf('prayer-allahu-akbar-33');
    const tahlilIdx = afterPrayerIds.indexOf('tahlil-100');
    expect(takbirIdx).toBeGreaterThan(-1);
    expect(tahlilIdx).toBe(takbirIdx + 1);
    expect(afterPrayerIds[afterPrayerIds.length - 1]).toBe('prayer-ainni-ala-dhikrika');

    const sleepIds = getAdhkarsByCategory('sleep').map(d => d.id);
    expect(sleepIds[0]).toBe('ayat-al-kursi');
    expect(sleepIds[sleepIds.length - 1]).toBe('sleep-bismika-amutu');

    const morningIds = getAdhkarsByCategory('morning').map(d => d.id);
    expect(morningIds[0]).toBe('ayat-al-kursi');
    expect(morningIds.slice(-2)).toEqual(['tahlil-100', 'subhanallah-wa-bihamdihi-100']);

    const eveningIds = getAdhkarsByCategory('evening').map(d => d.id);
    expect(eveningIds[0]).toBe('ayat-al-kursi');
    expect(eveningIds.slice(-2)).toEqual(['tahlil-100', 'subhanallah-wa-bihamdihi-100']);
  });
});
