export type HobbyCategory = 'all' | 'tech' | 'visual' | 'culinary' | 'audio' | 'writing' | 'craft';

export type DifficultyLevel = 'BEGINNER_FRIENDLY' | 'MODERATE';

export interface FreeToolResource {
  readonly name: string;
  readonly url: string;
  readonly isCompletelyFree: boolean;
}

export interface ZeroCostAlternative {
  readonly tools: readonly string[];
  readonly guideSummaryKey: string;
  readonly freeResources: readonly FreeToolResource[];
}

export interface QuickStep {
  readonly stepNumber: number;
  readonly titleKey: string;
  readonly estimatedMinutes: number;
  readonly actionDescriptionKey: string;
}

export interface HobbyTrack {
  readonly id: string;
  readonly titleKey: string;
  readonly category: HobbyCategory;
  readonly difficultyLevel: DifficultyLevel;
  readonly iconName: string;
  readonly marketCostEstimate: number;
  readonly marketCostFormatted: string;
  readonly marketCostDescriptionKey: string;
  readonly zeroCostAlternative: ZeroCostAlternative;
  readonly quickSteps: readonly QuickStep[];
}
