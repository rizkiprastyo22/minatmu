export interface ValidatedWork {
  readonly id: string;
  readonly hobbyId: string;
  readonly hobbyTitleKey: string;
  readonly authorName: string;
  readonly photoUrl: string;
  readonly storyProcessKey: string;
  readonly externalLink?: string;
  readonly founderValidationCommentKey: string;
  readonly publishedAt: string;
  readonly priceFormatted: string;
  // Field contoh etalase prototipe latest. Opsional agar data/mock lama tetap valid.
  readonly roleLabel?: string;
  readonly title?: string;
  readonly description?: string;
  readonly thumbnailSvg?: string;
  readonly thumbnailAlt?: string;
}
