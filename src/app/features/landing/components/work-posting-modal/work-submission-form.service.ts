import { inject, Injectable } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import {
  WORK_SUBMISSION_EXTERNAL_LINK_PATTERN,
  WORK_SUBMISSION_STORY_MIN_LENGTH,
  WORK_VALIDATION_PRICE
} from '@core/constant/work-validation.constant';
import { WorkSubmissionPayload } from '@core/models/work-submission.model';

/**
 * Form Sub-Service (Layer 3) component-scoped: menginisialisasi FormGroup,
 * validasi input, dan perakitan payload simulasi posting karya.
 */
@Injectable()
export class WorkSubmissionFormService {
  private readonly formBuilder = inject(NonNullableFormBuilder);

  readonly form = this.formBuilder.group({
    authorName: this.formBuilder.control('', [Validators.required]),
    hobbyId: this.formBuilder.control('', [Validators.required]),
    photoUrl: this.formBuilder.control('', [Validators.required]),
    storyProcess: this.formBuilder.control('', [
      Validators.required,
      Validators.minLength(WORK_SUBMISSION_STORY_MIN_LENGTH)
    ]),
    externalLink: this.formBuilder.control('', [Validators.pattern(WORK_SUBMISSION_EXTERNAL_LINK_PATTERN)])
  });

  buildSubmissionPayload(): WorkSubmissionPayload {
    const value = this.form.getRawValue();
    return {
      authorName: value.authorName,
      hobbyId: value.hobbyId,
      photoUrl: value.photoUrl,
      storyProcess: value.storyProcess,
      externalLink: value.externalLink || undefined,
      price: WORK_VALIDATION_PRICE
    };
  }

  resetForm(): void {
    this.form.reset({
      authorName: '',
      hobbyId: '',
      photoUrl: '',
      storyProcess: '',
      externalLink: ''
    });
  }
}
