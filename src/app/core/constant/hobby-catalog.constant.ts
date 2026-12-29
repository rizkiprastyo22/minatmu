import { DifficultyLevel, HobbyCategory } from '@core/models/hobby-track.model';

export interface HobbyCategoryOption {
  readonly value: HobbyCategory;
  readonly labelKey: string;
}

export const HOBBY_CATEGORY_OPTIONS: readonly HobbyCategoryOption[] = [
  { value: 'all', labelKey: 'HobbyCatalogCategoryAllLabel' },
  { value: 'tech', labelKey: 'HobbyCatalogCategoryTechLabel' },
  { value: 'visual', labelKey: 'HobbyCatalogCategoryVisualLabel' },
  { value: 'culinary', labelKey: 'HobbyCatalogCategoryCulinaryLabel' },
  { value: 'audio', labelKey: 'HobbyCatalogCategoryAudioLabel' },
  { value: 'writing', labelKey: 'HobbyCatalogCategoryWritingLabel' },
  { value: 'craft', labelKey: 'HobbyCatalogCategoryCraftLabel' }
];

export const HOBBY_DIFFICULTY_LABEL_KEY_MAP: Readonly<Record<DifficultyLevel, string>> = {
  BEGINNER_FRIENDLY: 'HobbyCatalogDifficultyBeginnerLabel',
  MODERATE: 'HobbyCatalogDifficultyModerateLabel'
};
