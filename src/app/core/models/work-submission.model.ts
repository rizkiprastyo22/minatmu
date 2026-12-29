export interface WorkSubmissionPayload {
  readonly authorName: string;
  readonly hobbyId: string;
  readonly photoUrl: string;
  readonly storyProcess: string;
  readonly externalLink?: string;
  readonly price: number;
}
