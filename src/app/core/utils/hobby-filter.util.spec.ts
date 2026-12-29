import { describe, it, expect } from 'vitest';
import { countHobbyTracksByCategory, filterHobbyTracksByCategory } from './hobby-filter.util';
import { HobbyTrack } from '@core/models/hobby-track.model';

const mockHobbyTracks: HobbyTrack[] = [
  {
    id: 'web-dev',
    titleKey: 'hobbies.webDev.title',
    category: 'tech',
    difficultyLevel: 'BEGINNER_FRIENDLY',
    iconName: 'ic-code',
    marketCostEstimate: 3500000,
    marketCostFormatted: 'Rp 3.500.000+',
    marketCostDescriptionKey: 'hobbies.webDev.marketDesc',
    zeroCostAlternative: { tools: [], guideSummaryKey: 'hobbies.webDev.zeroSummary', freeResources: [] },
    quickSteps: []
  },
  {
    id: 'manual-brew',
    titleKey: 'hobbies.manualBrew.title',
    category: 'culinary',
    difficultyLevel: 'BEGINNER_FRIENDLY',
    iconName: 'ic-coffee',
    marketCostEstimate: 1800000,
    marketCostFormatted: 'Rp 1.800.000+',
    marketCostDescriptionKey: 'hobbies.manualBrew.marketDesc',
    zeroCostAlternative: { tools: [], guideSummaryKey: 'hobbies.manualBrew.zeroSummary', freeResources: [] },
    quickSteps: []
  },
  {
    id: 'design-3d',
    titleKey: 'hobbies.design3d.title',
    category: 'visual',
    difficultyLevel: 'MODERATE',
    iconName: 'ic-palette',
    marketCostEstimate: 2800000,
    marketCostFormatted: 'Rp 2.800.000+',
    marketCostDescriptionKey: 'hobbies.design3d.marketDesc',
    zeroCostAlternative: { tools: [], guideSummaryKey: 'hobbies.design3d.zeroSummary', freeResources: [] },
    quickSteps: []
  }
];

describe('filterHobbyTracksByCategory', () => {
  it('should return all hobby tracks when category is "all"', () => {
    const result = filterHobbyTracksByCategory(mockHobbyTracks, 'all');
    expect(result.length).toBe(3);
  });

  it('should return only hobby tracks matching the selected category', () => {
    const result = filterHobbyTracksByCategory(mockHobbyTracks, 'tech');
    expect(result.length).toBe(1);
    expect(result[0].id).toBe('web-dev');
  });

  it('should return an empty array when no hobby tracks match the category', () => {
    const result = filterHobbyTracksByCategory(mockHobbyTracks, 'audio');
    expect(result.length).toBe(0);
  });

  it('should not mutate the original array', () => {
    const result = filterHobbyTracksByCategory(mockHobbyTracks, 'all');
    expect(result).not.toBe(mockHobbyTracks);
  });
});

describe('countHobbyTracksByCategory', () => {
  it('should count all hobby tracks for category "all"', () => {
    expect(countHobbyTracksByCategory(mockHobbyTracks, 'all')).toBe(3);
  });

  it('should count hobby tracks matching a specific category', () => {
    expect(countHobbyTracksByCategory(mockHobbyTracks, 'culinary')).toBe(1);
  });

  it('should return 0 for a category with no matches', () => {
    expect(countHobbyTracksByCategory(mockHobbyTracks, 'writing')).toBe(0);
  });
});
