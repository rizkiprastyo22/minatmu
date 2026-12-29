import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HobbyTrack } from '@core/models/hobby-track.model';

@Component({
  selector: 'app-hobby-guide-modal',
  standalone: true,
  imports: [TranslatePipe],
  host: {
    '(window:keydown.escape)': 'onCloseRequested()',
    '(keydown.escape)': 'onCloseRequested()'
  },
  template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 modal-backdrop-animate"
      (click)="onCloseRequested()"
    >
      <div
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'hobby-guide-modal-title'"
        (click)="$event.stopPropagation()"
        class="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-xl overflow-hidden modal-content-animate"
      >
        <!-- Modal Header -->
        <div class="flex items-start justify-between gap-4 border-b border-slate-100 p-6">
          <div class="flex items-start gap-3.5">
            <div class="shrink-0 w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center p-1.5">
              <img
                [src]="'assets/icons/' + hobby().iconName + '.svg'"
                [alt]="('HobbyCardIllustrationAltPrefix' | translate) + ' ' + (hobby().titleKey | translate)"
                class="w-full h-full object-contain"
                width="44"
                height="44"
              />
            </div>
            <div class="flex flex-col gap-1">
              <span class="inline-flex w-fit items-center rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                {{ 'HobbyGuideModalTitlePrefix' | translate }}
              </span>
              <h2 id="hobby-guide-modal-title" class="text-lg lg:text-xl font-bold text-slate-900">
                {{ hobby().titleKey | translate }}
              </h2>
            </div>
          </div>
          <button
            type="button"
            [attr.aria-label]="'HobbyGuideModalCloseButtonAriaLabel' | translate"
            (click)="onCloseRequested()"
            class="shrink-0 flex items-center justify-center w-9 h-9 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            <svg class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>

        <!-- Modal Body -->
        <div class="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          <!-- Summary Box -->
          <div class="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
            <p class="text-sm text-slate-700 leading-relaxed font-medium">
              {{ hobby().zeroCostAlternative.guideSummaryKey | translate }}
            </p>
          </div>

          <!-- Tools / Software Gratis -->
          @if (hobby().zeroCostAlternative.tools.length > 0) {
            <div class="flex flex-col gap-2">
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {{ 'HobbyCardZeroCostToolsLabel' | translate }}
              </span>
              <div class="flex flex-wrap gap-2">
                @for (tool of hobby().zeroCostAlternative.tools; track tool) {
                  <span class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
                    {{ tool }}
                  </span>
                }
              </div>
            </div>
          }

          <!-- Langkah Eksperimen 30 Menit -->
          <div class="flex flex-col gap-3">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {{ 'HobbyCardQuickStepsLabel' | translate }}
            </span>
            <ol class="flex flex-col gap-3">
              @for (step of hobby().quickSteps; track step.stepNumber) {
                <li class="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
                  <span class="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {{ step.stepNumber }}
                  </span>
                  <div class="flex-1 flex flex-col gap-1">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <span class="text-sm font-semibold text-slate-900">
                        {{ step.titleKey | translate }}
                      </span>
                      <span class="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                        {{ step.estimatedMinutes }} {{ 'HobbyCardStepMinutesSuffixLabel' | translate }}
                      </span>
                    </div>
                    <p class="text-sm text-slate-600 leading-relaxed">
                      {{ step.actionDescriptionKey | translate }}
                    </p>
                  </div>
                </li>
              }
            </ol>
          </div>

          <!-- Free Resources Links -->
          @if (hobby().zeroCostAlternative.freeResources.length > 0) {
            <div class="flex flex-col gap-2 pt-1 border-t border-slate-100">
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {{ 'HobbyCardFreeResourceLinkLabel' | translate }}
              </span>
              <div class="flex flex-col gap-2">
                @for (resource of hobby().zeroCostAlternative.freeResources; track resource.url) {
                  <a
                    [href]="resource.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 underline decoration-indigo-200 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                  >
                    <svg class="w-4 h-4 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                      <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                    </svg>
                    {{ resource.name }}
                  </a>
                }
              </div>
            </div>
          }
        </div>

        <!-- Modal Footer -->
        <div class="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
          <button
            type="button"
            (click)="onCloseRequested()"
            class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white transition-colors duration-200 ease-out hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            {{ 'HobbyGuideModalCloseActionLabel' | translate }}
          </button>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HobbyGuideModalComponent {
  readonly hobby = input.required<HobbyTrack>();
  readonly closeModal = output<void>();

  onCloseRequested(): void {
    this.closeModal.emit();
  }
}
