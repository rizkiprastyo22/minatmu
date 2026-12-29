import { WORK_VALIDATION_PRICE_FORMATTED } from '@core/constant/work-validation.constant';
import { ValidatedWork } from '@core/models/validated-work.model';
import { WorkSubmissionPayload } from '@core/models/work-submission.model';

/**
 * Pure helper view-only prototype: merakit objek ValidatedWork simulasi dari payload
 * formulir posting, lengkap dengan lockey komentar validasi eksklusif Founder instan.
 * Tidak melakukan panggilan HTTP maupun mutasi state apa pun (fungsi murni).
 */
export function buildSimulatedValidatedWork(
  payload: WorkSubmissionPayload,
  hobbyTitleKey: string,
  publishedAt: string
): ValidatedWork {
  return {
    id: `work-simulated-${Date.now()}`,
    hobbyId: payload.hobbyId,
    hobbyTitleKey,
    authorName: payload.authorName,
    photoUrl: payload.photoUrl,
    storyProcessKey: '',
    externalLink: payload.externalLink,
    founderValidationCommentKey: 'WorkPostingModalSimulatedFounderComment',
    publishedAt,
    priceFormatted: WORK_VALIDATION_PRICE_FORMATTED
  };
}
