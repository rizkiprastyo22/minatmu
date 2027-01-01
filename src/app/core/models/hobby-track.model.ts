export type HobbyCategory =
  | 'all'
  | 'tech'
  | 'visual'
  | 'culinary'
  | 'audio'
  | 'writing'
  | 'craft'
  | 'ai-data'
  | 'business-product'
  | 'visual-design'
  | 'education-language';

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

export interface GuideStepReference {
  readonly title: string;
  readonly url: string;
  readonly what: string;
}

/** Satu langkah panduan 30 menit prototipe latest (6 langkah per minat). */
export interface GuideStep {
  readonly title: string;
  readonly minutes: number;
  readonly linesHtml: readonly string[];
  readonly prompt?: string;
  readonly noteHtml?: string;
  readonly refs?: readonly GuideStepReference[];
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
  // Field konten prototipe latest (top 10). Opsional agar data/mock lama tetap valid.
  readonly name?: string;
  readonly categoryLabel?: string;
  readonly badge?: string;
  readonly descriptionHtml?: string;
  readonly reasonHtml?: string;
  readonly detailHtml?: string;
  readonly firstWorkHtml?: string;
  readonly needsHtml?: readonly string[];
  readonly guideSteps?: readonly GuideStep[];
  readonly showcaseMomentHtml?: string;
}
