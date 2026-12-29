import { describe, it, expect } from 'vitest';
import { buildSimulatedValidatedWork } from './validation-mock.util';
import { WorkSubmissionPayload } from '@core/models/work-submission.model';
import { WORK_VALIDATION_PRICE_FORMATTED } from '@core/constant/work-validation.constant';

describe('buildSimulatedValidatedWork', () => {
  const payload: WorkSubmissionPayload = {
    authorName: 'Dimas',
    hobbyId: 'web-dev',
    photoUrl: 'assets/images/mock-photo.svg',
    storyProcess: 'Proses mengulik pertama kali membuat tombol interaktif.',
    externalLink: 'https://github.com/dimas/mini',
    price: 10000
  };

  it('should build a ValidatedWork object carrying the submitted author, hobby and link', () => {
    const result = buildSimulatedValidatedWork(payload, 'hobbies.webDev.title', '2026-11-08');

    expect(result.authorName).toBe('Dimas');
    expect(result.hobbyId).toBe('web-dev');
    expect(result.hobbyTitleKey).toBe('hobbies.webDev.title');
    expect(result.photoUrl).toBe(payload.photoUrl);
    expect(result.externalLink).toBe(payload.externalLink);
    expect(result.publishedAt).toBe('2026-11-08');
  });

  it('should always assign the exclusive founder comment translation key', () => {
    const result = buildSimulatedValidatedWork(payload, 'hobbies.webDev.title', '2026-11-08');
    expect(result.founderValidationCommentKey).toBe('WorkPostingModalSimulatedFounderComment');
  });

  it('should always format the price as the fixed Rp 10.000 string', () => {
    const result = buildSimulatedValidatedWork(payload, 'hobbies.webDev.title', '2026-11-08');
    expect(result.priceFormatted).toBe(WORK_VALIDATION_PRICE_FORMATTED);
  });

  it('should generate a unique id for each simulated work', () => {
    const first = buildSimulatedValidatedWork(payload, 'hobbies.webDev.title', '2026-11-08');
    expect(first.id).toContain('work-simulated-');
  });
});
