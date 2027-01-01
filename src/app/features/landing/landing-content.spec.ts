// @ts-expect-error @types/node tidak terpasang, vitest menyelesaikan node:fs saat runtime
import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { HobbyTrack } from '@core/models/hobby-track.model';
import { ValidatedWork } from '@core/models/validated-work.model';

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, 'utf-8')) as T;
}

function flattenKeys(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) {
    return [prefix];
  }
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    flattenKeys(child, prefix ? `${prefix}.${key}` : key)
  );
}

describe('Landing Release 1.1 content data', () => {
  const hobbies = readJson<HobbyTrack[]>('src/assets/json/hobbies.json');
  const works = readJson<ValidatedWork[]>('src/assets/json/validated-works.json');

  it('should contain the top 10 interests in 4 categories', () => {
    expect(hobbies.length).toBe(10);
    const categories = [...new Set(hobbies.map((hobby) => hobby.categoryLabel))];
    expect(categories).toEqual([
      'AI & Data',
      'Business & Product',
      'Visual Design',
      'Education & Language'
    ]);
    for (const hobby of hobbies) {
      expect(hobby.badge).toBe('Ramah Pemula');
      expect(hobby.name).toBeTruthy();
      expect(hobby.descriptionHtml).toBeTruthy();
      expect(hobby.firstWorkHtml).toBeTruthy();
      expect(hobby.needsHtml?.length).toBeGreaterThan(0);
    }
  });

  it('should give every interest 6 guide steps totalling 30 minutes', () => {
    for (const hobby of hobbies) {
      expect(hobby.guideSteps?.length, hobby.id).toBe(6);
      const totalMinutes = (hobby.guideSteps ?? []).reduce((sum, step) => sum + step.minutes, 0);
      expect(totalMinutes, hobby.id).toBe(30);
      expect(hobby.quickSteps.length, hobby.id).toBe(6);
    }
  });

  it('should give every showcase moment exactly 3 bold segments', () => {
    for (const hobby of hobbies) {
      const boldCount = (hobby.showcaseMomentHtml ?? '').match(/<b>/g)?.length ?? 0;
      expect(boldCount, hobby.id).toBe(3);
    }
  });

  it('should not point to a posting button anywhere in the guide data', () => {
    expect(JSON.stringify(hobbies)).not.toContain('Posting Hasil Karyamu');
  });

  it('should contain exactly 3 showcase examples', () => {
    expect(works.length).toBe(3);
    for (const work of works) {
      expect(work.roleLabel).toBeTruthy();
      expect(work.title).toBeTruthy();
      expect(work.description).toBeTruthy();
      expect(work.thumbnailSvg).toContain('<svg');
      expect(work.externalLink).toBeUndefined();
    }
  });

  it('should keep Indonesian and English i18n keys in parity', () => {
    const idKeys = flattenKeys(readJson('src/assets/i18n/id.json')).sort();
    const enKeys = flattenKeys(readJson('src/assets/i18n/en.json')).sort();
    expect(enKeys).toEqual(idKeys);
  });

  it('should use the latest hero, catalog, showcase and closing copy in Indonesian', () => {
    const id = readJson<Record<string, string>>('src/assets/i18n/id.json');
    expect(id['LandingHeroTitleLine1Header']).toBe('Belum yakin minatmu apa?');
    expect(id['LandingHeroTitleLine2Header']).toBe('Yuk ulik dulu 30 menit.');
    expect(id['LandingHeroStartButtonLabel']).toBe('Ulik Minat Pertamaku');
    expect(id['HobbyCatalogShowMoreButtonLabel']).toBe('Lihat 5 minat lainnya');
    expect(id['WorkShowcaseSectionTitleHeader']).toBe('30 menit bisa jadi apa?');
    expect(id['LandingClosingTitleHeader']).toBe('Mau mulai dari minat yang mana?');
    expect(id['HobbyGuideModalStartButtonLabel']).toBe('Ulik Minat Ini');
  });
});
