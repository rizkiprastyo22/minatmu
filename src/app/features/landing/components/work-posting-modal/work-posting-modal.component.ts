import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { WORK_VALIDATION_PRICE_FORMATTED } from '@core/constant/work-validation.constant';
import { HobbyTrack } from '@core/models/hobby-track.model';
import { ValidatedWork } from '@core/models/validated-work.model';
import { buildSimulatedValidatedWork } from '@core/utils/validation-mock.util';
import { WorkSubmissionFormService } from './work-submission-form.service';

type PostingModalStep = 'form' | 'payment' | 'success';

@Component({
  selector: 'app-work-posting-modal',
  standalone: true,
  imports: [TranslatePipe, ReactiveFormsModule],
  providers: [WorkSubmissionFormService],
  host: {
    '(keydown.escape)': 'onCloseRequested()'
  },
  template: `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 modal-backdrop-animate" (click)="onCloseRequested()">
      <div
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'work-posting-modal-title'"
        (click)="$event.stopPropagation()"
        class="flex max-h-[calc(100svh-32px)] w-full max-w-lg modal-scroll flex-col gap-5 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl modal-content-animate"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="flex flex-col gap-1">
            <h2 id="work-posting-modal-title" class="text-lg font-bold text-slate-900">
              {{ 'WorkPostingModalTitleHeader' | translate }}
            </h2>
            <p class="text-sm text-slate-600">{{ 'WorkPostingModalSubtitleDescription' | translate }}</p>
          </div>
          <button
            type="button"
            [attr.aria-label]="'WorkPostingModalCloseButtonAriaLabel' | translate"
            (click)="onCloseRequested()"
            class="shrink-0 flex items-center justify-center w-9 h-9 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            <svg class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>

        @switch (step()) {
          @case ('form') {
            <form [formGroup]="formService.form" (ngSubmit)="onProceedToPayment()" class="flex flex-col gap-4">
              <div class="flex flex-col gap-1.5">
                <label for="authorName" class="text-sm font-semibold text-slate-800">{{ 'WorkPostingModalAuthorNameLabel' | translate }}</label>
                <input
                  id="authorName"
                  type="text"
                  formControlName="authorName"
                  [placeholder]="'WorkPostingModalAuthorNamePlaceholder' | translate"
                  class="rounded-xl border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                />
                @if (formService.form.controls.authorName.invalid && formService.form.controls.authorName.touched) {
                  <span class="text-xs font-medium text-red-600">{{ 'WorkPostingModalFieldRequiredErrorLabel' | translate }}</span>
                }
              </div>

              <div class="flex flex-col gap-1.5">
                <label for="hobbyId" class="text-sm font-semibold text-slate-800">{{ 'WorkPostingModalHobbySelectLabel' | translate }}</label>
                <select
                  id="hobbyId"
                  formControlName="hobbyId"
                  class="rounded-xl border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <option value="" disabled>{{ 'WorkPostingModalHobbySelectPlaceholder' | translate }}</option>
                  @for (hobby of hobbyOptions(); track hobby.id) {
                    <option [value]="hobby.id">{{ hobby.titleKey | translate }}</option>
                  }
                </select>
                @if (formService.form.controls.hobbyId.invalid && formService.form.controls.hobbyId.touched) {
                  <span class="text-xs font-medium text-red-600">{{ 'WorkPostingModalFieldRequiredErrorLabel' | translate }}</span>
                }
              </div>

              <div class="flex flex-col gap-1.5">
                <label for="photoUrl" class="text-sm font-semibold text-slate-800">{{ 'WorkPostingModalPhotoUrlLabel' | translate }}</label>
                <input
                  id="photoUrl"
                  type="text"
                  formControlName="photoUrl"
                  [placeholder]="'WorkPostingModalPhotoUrlPlaceholder' | translate"
                  class="rounded-xl border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                />
                @if (formService.form.controls.photoUrl.invalid && formService.form.controls.photoUrl.touched) {
                  <span class="text-xs font-medium text-red-600">{{ 'WorkPostingModalFieldRequiredErrorLabel' | translate }}</span>
                }
              </div>

              <div class="flex flex-col gap-1.5">
                <label for="storyProcess" class="text-sm font-semibold text-slate-800">{{ 'WorkPostingModalStoryLabel' | translate }}</label>
                <textarea
                  id="storyProcess"
                  rows="3"
                  formControlName="storyProcess"
                  [placeholder]="'WorkPostingModalStoryPlaceholder' | translate"
                  class="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                ></textarea>
                @if (formService.form.controls.storyProcess.invalid && formService.form.controls.storyProcess.touched) {
                  <span class="text-xs font-medium text-red-600">{{ 'WorkPostingModalStoryTooShortErrorLabel' | translate }}</span>
                }
              </div>

              <div class="flex flex-col gap-1.5">
                <label for="externalLink" class="text-sm font-semibold text-slate-800">{{ 'WorkPostingModalExternalLinkLabel' | translate }}</label>
                <input
                  id="externalLink"
                  type="text"
                  formControlName="externalLink"
                  [placeholder]="'WorkPostingModalExternalLinkPlaceholder' | translate"
                  class="rounded-xl border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                />
                @if (formService.form.controls.externalLink.invalid && formService.form.controls.externalLink.touched) {
                  <span class="text-xs font-medium text-red-600">{{ 'WorkPostingModalExternalLinkInvalidErrorLabel' | translate }}</span>
                }
              </div>

              <div class="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3">
                <span class="text-sm font-semibold text-indigo-700">
                  {{ 'WorkPostingModalPriceSummaryLabel' | translate: { price: priceFormatted } }}
                </span>
              </div>

              <button
                type="submit"
                class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 min-h-[48px] text-sm font-semibold text-white transition-colors duration-200 ease-out hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
              >
                {{ 'WorkPostingModalSubmitButtonLabel' | translate }}
              </button>
            </form>
          }
          @case ('payment') {
            <div class="flex flex-col items-center gap-4 text-center">
              <h3 class="text-base font-bold text-slate-900">{{ 'WorkPostingModalPaymentStepTitleLabel' | translate }}</h3>
              <div class="flex h-40 w-40 items-center justify-center rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50">
                <svg class="h-20 w-20 text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm0 4h3v4h-5v-2h2v-2zm-4 0h2v2h-2v-2z"/>
                </svg>
              </div>
              <p class="text-sm text-slate-600">{{ 'WorkPostingModalPaymentStepDescriptionLabel' | translate }}</p>
              <div class="flex w-full flex-col gap-2.5">
                <button
                  type="button"
                  (click)="onConfirmPayment()"
                  class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 min-h-[48px] text-sm font-semibold text-white transition-colors duration-200 ease-out hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                >
                  {{ 'WorkPostingModalConfirmPaymentButtonLabel' | translate }}
                </button>
                <button
                  type="button"
                  (click)="onBackToForm()"
                  class="inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-3 min-h-[48px] text-sm font-semibold text-slate-700 transition-colors duration-200 ease-out hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                >
                  {{ 'WorkPostingModalBackButtonLabel' | translate }}
                </button>
              </div>
            </div>
          }
          @case ('success') {
            <div class="flex flex-col items-center gap-4 text-center">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <svg class="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
                </svg>
              </div>
              <h3 class="text-base font-bold text-slate-900">{{ 'WorkPostingModalSuccessTitleLabel' | translate }}</h3>
              <p class="text-sm text-slate-600">{{ 'WorkPostingModalSuccessDescriptionLabel' | translate }}</p>
              <button
                type="button"
                (click)="onViewInShowcase()"
                class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 min-h-[48px] text-sm font-semibold text-white transition-colors duration-200 ease-out hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
              >
                {{ 'WorkPostingModalSuccessCtaLabel' | translate }}
              </button>
            </div>
          }
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkPostingModalComponent {
  readonly hobbyOptions = input.required<HobbyTrack[]>();
  readonly closeModal = output<void>();
  readonly workPublished = output<ValidatedWork>();

  readonly formService = inject(WorkSubmissionFormService);
  protected readonly step = signal<PostingModalStep>('form');
  protected readonly priceFormatted = WORK_VALIDATION_PRICE_FORMATTED;

  private publishedWork: ValidatedWork | null = null;

  onCloseRequested(): void {
    this.closeModal.emit();
  }

  onProceedToPayment(): void {
    if (this.formService.form.invalid) {
      this.formService.form.markAllAsTouched();
      return;
    }
    this.step.set('payment');
  }

  onBackToForm(): void {
    this.step.set('form');
  }

  onConfirmPayment(): void {
    const payload = this.formService.buildSubmissionPayload();
    const selectedHobby = this.hobbyOptions().find((hobby) => hobby.id === payload.hobbyId);
    this.publishedWork = buildSimulatedValidatedWork(
      payload,
      selectedHobby?.titleKey ?? '',
      new Date().toISOString().slice(0, 10)
    );
    this.step.set('success');
  }

  onViewInShowcase(): void {
    if (this.publishedWork) {
      this.workPublished.emit(this.publishedWork);
    }
  }
}
