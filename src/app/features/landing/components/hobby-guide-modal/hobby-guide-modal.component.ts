import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  input,
  output,
  signal
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { GuideStep, HobbyTrack } from '@core/models/hobby-track.model';
import { HOBBY_DIFFICULTY_LABEL_KEY_MAP } from '@core/constant/hobby-catalog.constant';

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
      class="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/55 px-3 py-4 modal-backdrop-animate"
      (click)="onCloseRequested()"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hobby-guide-modal-title"
        (click)="$event.stopPropagation()"
        class="flex max-h-[min(calc(100svh-32px),760px)] w-full max-w-[620px] flex-col rounded-[20px] bg-white py-5 pl-5 sm:py-6 sm:pl-6 shadow-xl modal-content-animate"
      >
        <div class="flex items-start justify-between gap-4 border-b border-slate-200 pb-3 mb-3 shrink-0 pr-5 sm:pr-6">
          <div class="min-w-0 flex-1">
            <h2 id="hobby-guide-modal-title" class="text-[clamp(19px,2.2vw,24px)] font-bold leading-[1.25] text-slate-900">
              {{ displayName() }}
            </h2>
            <span class="mt-2 inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-[13px] font-bold text-indigo-600">
              {{ badgeLabel() }}
            </span>
          </div>
          <button
            type="button"
            [attr.aria-label]="'HobbyGuideModalCloseButtonAriaLabel' | translate"
            (click)="onCloseRequested()"
            class="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-lg text-slate-700 transition-colors duration-200 ease-out hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            ✕
          </button>
        </div>

        @if (guideOpen()) {
          <div class="shrink-0 pr-5 sm:pr-6">
            <div class="border border-slate-200 rounded-[14px] px-3.5 py-3 bg-slate-100 mb-3" aria-live="polite">
              <div class="flex items-center justify-between gap-3">
                <b class="text-slate-900">
                  {{ 'HobbyGuideModalProgressLabel' | translate: { done: doneCount(), total: steps().length } }}
                </b>
                <span class="text-slate-600">±30 {{ 'HobbyCardStepMinutesSuffixLabel' | translate }}</span>
              </div>
              <div
                class="mt-2 h-[9px] overflow-hidden rounded-full bg-slate-200"
                role="progressbar"
                aria-valuemin="0"
                [attr.aria-valuemax]="steps().length"
                [attr.aria-valuenow]="doneCount()"
              >
                <div class="h-full rounded-full bg-indigo-600 transition-[width] duration-300 ease-out" [style.width.%]="progressPercent()"></div>
              </div>
              <p class="mt-1.5 text-sm text-slate-500">{{ 'HobbyGuideModalProgressSavedLabel' | translate }}</p>
            </div>
          </div>
        }

        <div class="modal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain pb-1 pr-5 sm:pr-6">

          @if (hobby().reasonHtml; as reasonHtml) {
            <p class="rich-text text-[15px] text-slate-600 leading-relaxed" [innerHTML]="reasonHtml"></p>
          } @else {
            <p class="text-[15px] text-slate-600 leading-relaxed">
              {{ hobby().zeroCostAlternative.guideSummaryKey | translate }}
            </p>
          }
          @if (hobby().detailHtml; as detailHtml) {
            <p class="rich-text mt-2.5 text-[15px] text-slate-600 leading-relaxed" [innerHTML]="detailHtml"></p>
          }

          @if (hobby().firstWorkHtml; as firstWorkHtml) {
            <div class="mt-[18px]">
              <h3 class="text-base font-bold text-slate-900 mb-2">{{ 'HobbyGuideModalFirstWorkHeader' | translate }}</h3>
              <p class="rich-text text-[15px] text-slate-600 leading-relaxed" [innerHTML]="firstWorkHtml"></p>
            </div>
          }

          <div class="mt-[18px]">
            <h3 class="text-base font-bold text-slate-900 mb-2">{{ 'HobbyGuideModalNeedsHeader' | translate }}</h3>
            <ul class="list-disc pl-5 flex flex-col gap-1">
              @for (need of needsHtml(); track $index) {
                <li class="rich-text text-[15px] text-slate-600 leading-relaxed" [innerHTML]="need"></li>
              }
            </ul>
          </div>

          @if (guideOpen()) {
            <div class="mt-[18px]">
              <h3 class="text-base font-bold text-slate-900 mb-2">{{ 'HobbyCardQuickStepsLabel' | translate }}</h3>
              <ol class="flex flex-col gap-3">
                @for (step of steps(); track $index; let i = $index) {
                  <li
                    class="border rounded-[14px] p-3.5 cursor-pointer"
                    [class.border-indigo-600]="reading() === i"
                    [class.border-slate-200]="reading() !== i"
                    (click)="reading.set(i)"
                  >
                    <div class="flex items-center gap-2.5">
                      <span class="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-indigo-50 text-indigo-800 font-extrabold">
                        {{ i + 1 }}
                      </span>
                      <span class="flex-1 font-extrabold text-slate-900" [class.line-through]="i < doneCount()">
                        {{ step.title }}
                      </span>
                      <span class="text-[13px] text-slate-500">
                        {{ step.minutes }} {{ 'HobbyCardStepMinutesSuffixLabel' | translate }}
                      </span>
                    </div>
                    <ul class="list-disc pl-5 mt-2.5 flex flex-col gap-1">
                      @for (line of step.linesHtml; track $index) {
                        <li class="rich-text text-[15px] text-slate-600 leading-relaxed" [innerHTML]="line"></li>
                      }
                    </ul>
                    @if (step.prompt; as prompt) {
                      <pre class="mt-2.5 bg-indigo-950 text-indigo-50 rounded-xl p-3.5 whitespace-pre-wrap break-words text-[13px] leading-relaxed max-h-80 overflow-auto">{{ prompt }}</pre>
                      <button
                        type="button"
                        (click)="copyPrompt(i, prompt); $event.stopPropagation()"
                        class="mt-2.5 inline-flex items-center justify-center rounded-[14px] bg-white text-indigo-800 border border-slate-200 px-4 min-h-[44px] text-sm font-bold cursor-pointer transition-colors duration-200 ease-out hover:border-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        {{ (copiedStep() === i ? 'HobbyGuideModalPromptCopiedButtonLabel' : 'HobbyGuideModalCopyPromptButtonLabel') | translate }}
                      </button>
                      @if (step.noteHtml; as noteHtml) {
                        <p class="rich-text mt-2 text-[15px] text-slate-600 leading-relaxed" [innerHTML]="noteHtml"></p>
                      }
                    }
                    @for (ref of step.refs ?? []; track ref.url) {
                      <p class="mt-2 text-[15px] text-slate-600 leading-relaxed">
                        <a [href]="ref.url" target="_blank" rel="noopener noreferrer" class="text-indigo-600 font-bold underline decoration-indigo-200 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">{{ ref.title }}</a>, {{ ref.what }}
                      </p>
                    }
                    <div class="mt-3 flex items-center gap-3.5">
                      @if (i < doneCount()) {
                        <span class="text-teal-700 font-extrabold">✓ {{ 'HobbyGuideModalStepDoneLabel' | translate }}</span>
                        <button
                          type="button"
                          (click)="unmark(i); $event.stopPropagation()"
                          class="text-indigo-600 font-extrabold cursor-pointer py-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                        >
                          {{ 'HobbyGuideModalStepUndoButtonLabel' | translate }}
                        </button>
                      } @else {
                        <button
                          type="button"
                          (click)="markDone(i); $event.stopPropagation()"
                          class="text-indigo-600 font-extrabold cursor-pointer py-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                        >
                          ✓ {{ 'HobbyGuideModalStepMarkDoneButtonLabel' | translate }}
                        </button>
                      }
                    </div>
                  </li>
                }
              </ol>

              @if (hobby().zeroCostAlternative.freeResources.length > 0 && !hobby().guideSteps) {
                <div class="mt-[18px] flex flex-col gap-2">
                  @for (resource of hobby().zeroCostAlternative.freeResources; track resource.url) {
                    <a
                      [href]="resource.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex w-fit items-center text-[15px] font-bold text-indigo-600 underline decoration-indigo-200 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                    >
                      {{ resource.name }}
                    </a>
                  }
                </div>
              }

              @if (hobby().showcaseMomentHtml; as showcaseMomentHtml) {
                <div class="mt-[18px] border border-slate-200 rounded-[14px] p-3.5 bg-slate-50">
                  <p class="text-[15px] text-slate-700 leading-relaxed">
                    <b>{{ 'HobbyGuideModalShowcaseMomentLabel' | translate }}</b>
                    <span class="rich-text" [innerHTML]="showcaseMomentHtml"></span>
                  </p>
                </div>
              }
            </div>
          }
        </div>

        @if (!guideOpen()) {
          <div class="mt-5 shrink-0 pr-5 sm:pr-6">
            <button
              type="button"
              (click)="guideOpen.set(true)"
              class="inline-flex w-full items-center justify-center rounded-[14px] bg-indigo-600 px-7 min-h-[52px] text-base font-bold text-white transition-colors duration-200 ease-out hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
            >
              {{ 'HobbyGuideModalStartButtonLabel' | translate }}
            </button>
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HobbyGuideModalComponent implements OnInit, OnDestroy {
  readonly hobby = input.required<HobbyTrack>();
  readonly closeModal = output<void>();

  protected readonly guideOpen = signal(false);
  protected readonly reading = signal(0);
  protected readonly doneCount = signal(0);
  protected readonly copiedStep = signal(-1);

  protected readonly steps = computed<readonly GuideStep[]>(() => {
    const hobby = this.hobby();
    if (hobby.guideSteps?.length) {
      return hobby.guideSteps;
    }
    // Data lama tanpa guideSteps: rakit dari quickSteps agar modal tetap utuh.
    return hobby.quickSteps.map((step) => ({
      title: step.titleKey,
      minutes: step.estimatedMinutes,
      linesHtml: [step.actionDescriptionKey]
    }));
  });

  protected readonly progressPercent = computed(() =>
    this.steps().length ? Math.round((this.doneCount() / this.steps().length) * 100) : 0
  );

  protected readonly needsHtml = computed<readonly string[]>(() => {
    const hobby = this.hobby();
    return hobby.needsHtml?.length ? hobby.needsHtml : hobby.zeroCostAlternative.tools;
  });

  ngOnInit(): void {
    const saved = Number(localStorage.getItem(this.progressStorageKey()) ?? 0);
    this.doneCount.set(
      Number.isFinite(saved) ? Math.min(Math.max(saved, 0), this.steps().length) : 0
    );
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  protected displayName(): string {
    return this.hobby().name ?? this.hobby().titleKey;
  }

  protected badgeLabel(): string {
    return this.hobby().badge ?? HOBBY_DIFFICULTY_LABEL_KEY_MAP[this.hobby().difficultyLevel];
  }

  onCloseRequested(): void {
    this.closeModal.emit();
  }

  // Tandai selesai hanya alat bantu, bukan gerbang. Menandai langkah n
  // menyelesaikan 1 sampai n, membatalkan n mengembalikan n dan sesudahnya.
  protected markDone(index: number): void {
    this.saveDoneCount(index + 1);
  }

  protected unmark(index: number): void {
    this.saveDoneCount(index);
  }

  protected async copyPrompt(index: number, prompt: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(prompt);
      this.copiedStep.set(index);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = prompt;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        this.copiedStep.set(index);
      } catch {
        this.copiedStep.set(-2);
      }
      document.body.removeChild(textarea);
    }
  }

  private saveDoneCount(count: number): void {
    this.doneCount.set(count);
    localStorage.setItem(this.progressStorageKey(), String(count));
  }

  private progressStorageKey(): string {
    return `minatmu-progress-${this.hobby().id}`;
  }
}
