import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild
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
        <div class="flex items-start justify-between gap-4 border-b border-slate-200 pb-3 mb-3 shrink-0 mr-5 sm:mr-6">
          <div class="min-w-0 flex-1">
            <h2 id="hobby-guide-modal-title" class="text-[clamp(19px,2.2vw,24px)] font-bold leading-[1.25] text-slate-900">
              {{ displayName() }}
            </h2>
            <span class="mt-2 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[12.5px] font-bold text-indigo-600">
              @switch (badgeLabel()) {
                @case ('Ramah Pemula') {
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-8"/><path d="M12 14C12 9 9 5 4 5c0 5 3 9 8 9z"/><path d="M12 13c0-4 2.5-7 8-7 0 4-2.5 7-8 7z"/></svg>
                }
                @case ('Hasil Cepat Terlihat') {
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>
                }
                @case ('Modal Karier') {
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/></svg>
                }
              }
              <span>{{ badgeLabel() }}</span>
            </span>
          </div>
          <button
            #closeButton
            type="button"
            [attr.aria-label]="'HobbyGuideModalCloseButtonAriaLabel' | translate"
            (click)="onCloseRequested()"
            class="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-lg text-black transition-colors duration-200 ease-out hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            ✕
          </button>
        </div>

        @if (guideOpen()) {
          <div class="shrink-0 pr-5 sm:pr-6">
            <div class="border border-slate-200 rounded-[14px] px-[14px] py-3 bg-slate-100 mb-3" aria-live="polite">
              <div class="flex items-center justify-between gap-2.5 text-[14.5px]">
                <b class="text-slate-900">
                  {{ 'HobbyGuideModalProgressLabel' | translate: { done: doneCount(), total: steps().length } }}
                </b>
                <span class="text-slate-900">±30 {{ 'HobbyCardStepMinutesSuffixLabel' | translate }}</span>
              </div>
              <div
                class="mt-2 h-[9px] overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-valuemin="0"
                [attr.aria-valuemax]="steps().length"
                [attr.aria-valuenow]="doneCount()"
              >
                <div class="h-full rounded-full bg-indigo-600 transition-[width] duration-300 ease-out" [style.width.%]="progressPercent()"></div>
              </div>
              <p class="mt-1 text-[12.5px] text-slate-500">{{ 'HobbyGuideModalProgressSavedLabel' | translate }}</p>
            </div>
          </div>
        }

        <div #scrollBody class="modal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain pb-3 pr-5 sm:pr-6">

          @if (hobby().reasonHtml; as reasonHtml) {
            <p class="rich-text mb-3 text-[15px] text-slate-600 leading-[1.55]" [innerHTML]="reasonHtml"></p>
          } @else {
            <p class="mb-3 text-[15px] text-slate-600 leading-[1.55]">
              {{ hobby().zeroCostAlternative.guideSummaryKey | translate }}
            </p>
          }
          @if (hobby().detailHtml; as detailHtml) {
            <p class="rich-text mt-2.5 text-[15px] text-slate-600 leading-[1.55]" [innerHTML]="detailHtml"></p>
          }

          @if (hobby().firstWorkHtml; as firstWorkHtml) {
            <div class="mt-[18px]">
              <h3 class="flex items-center gap-2 text-[16.5px] font-bold text-slate-900 mb-2"><span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] bg-indigo-50 text-indigo-600"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg></span>{{ 'HobbyGuideModalFirstWorkHeader' | translate }}</h3>
              <p class="rich-text text-[15px] text-slate-600 leading-[1.55]" [innerHTML]="firstWorkHtml"></p>
            </div>
          }

          <div class="mt-[18px]">
            <h3 class="flex items-center gap-2 text-[16.5px] font-bold text-slate-900 mb-2"><span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] bg-indigo-50 text-indigo-600"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16v13H4z"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M4 12h16"/></svg></span>{{ 'HobbyGuideModalNeedsHeader' | translate }}</h3>
            <ul class="list-disc pl-5">
              @for (need of needsHtml(); track $index) {
                <li class="rich-text text-[15px] text-slate-600 leading-[1.55]" [innerHTML]="need"></li>
              }
            </ul>
          </div>

          @if (guideOpen()) {
            <div class="guide-expand mt-[18px]">
              <h3 class="flex items-center gap-2 text-[16.5px] font-bold text-slate-900 mb-2"><span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] bg-indigo-50 text-indigo-600"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/></svg></span>{{ 'HobbyCardQuickStepsLabel' | translate }}</h3>
              <ol class="flex flex-col gap-2.5">
                @for (step of steps(); track $index; let i = $index) {
                  <li
                    [attr.data-step-index]="i"
                    tabindex="0"
                    role="button"
                    [attr.aria-label]="'Baca langkah ' + (i + 1) + ': ' + step.title"
                    [attr.aria-current]="reading() === i ? 'step' : null"
                    (keydown)="onStepKeydown($event, i)"
                    class="relative flex cursor-pointer gap-3 rounded-xl border-2 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    [class.border-indigo-600]="i < doneCount() || reading() === i"
                    [class.bg-indigo-50]="i < doneCount()"
                    [class.bg-slate-50]="i >= doneCount() && reading() !== i"
                    [class.border-slate-200]="i >= doneCount() && reading() !== i"
                    [class.shadow-[0_0_0_1px_#4f46e5]]="reading() === i"
                    (click)="reading.set(i)"
                  >
                    <span class="relative flex w-11 shrink-0 justify-center pt-0.5">
                      @if (i < steps().length - 1) {
                        <span class="absolute bottom-[-12px] top-0 w-0.5 bg-slate-200" aria-hidden="true"></span>
                      }
                      <span
                        class="z-[1] flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-sm font-extrabold"
                        [class.border-indigo-600]="i < doneCount() || reading() === i"
                        [class.bg-indigo-600]="i < doneCount()"
                        [class.bg-white]="i >= doneCount()"
                        [class.text-white]="i < doneCount()"
                        [class.text-indigo-800]="i >= doneCount() && reading() === i"
                        [class.border-slate-400]="i >= doneCount() && reading() !== i"
                        [class.text-slate-500]="i >= doneCount() && reading() !== i"
                        aria-hidden="true"
                      >{{ i < doneCount() ? '✓' : i + 1 }}</span>
                    </span>
                    <span class="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span class="flex flex-wrap items-start gap-2">
                        <b class="text-[15.5px]" [class.text-slate-500]="i >= doneCount() && reading() !== i" [class.text-slate-900]="i < doneCount() || reading() === i" [class.line-through]="i < doneCount()">{{ step.title }}</b>
                        @if (reading() === i) {
                          <span class="whitespace-nowrap rounded-full border border-indigo-600 bg-indigo-50 px-2 py-0.5 text-[11.5px] font-extrabold text-indigo-800">Sedang dibaca</span>
                        }
                      </span>
                      <span
                        class="inline-flex items-center gap-1 self-start whitespace-nowrap rounded-full border px-[9px] py-[3px] text-[12.5px] font-extrabold"
                        [class.border-indigo-600]="i < doneCount()"
                        [class.bg-indigo-50]="i < doneCount()"
                        [class.text-indigo-800]="i < doneCount()"
                        [class.border-slate-200]="i >= doneCount()"
                        [class.bg-slate-100]="i >= doneCount()"
                        [class.text-slate-500]="i >= doneCount() && reading() === i"
                        [class.text-slate-500]="i >= doneCount() && reading() !== i"
                      >
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                        ±{{ step.minutes }} mnt
                      </span>
                    <span class="flex flex-col gap-[3px]">
                      @for (line of step.linesHtml; track $index) {
                        <span class="rich-text text-[15px] leading-[1.55]" [class.text-slate-500]="i >= doneCount() && reading() !== i" [class.text-slate-600]="i < doneCount() || reading() === i">• <span [innerHTML]="line"></span></span>
                      }
                    </span>
                    @if (step.prompt; as prompt) {
                      <pre class="mt-2.5 bg-indigo-950 text-indigo-50 rounded-xl p-[14px] whitespace-pre-wrap break-words text-[13px] leading-[1.55] max-h-80 overflow-auto">{{ prompt }}</pre>
                      <button
                        type="button"
                        (click)="copyPrompt(i, prompt); $event.stopPropagation()"
                        class="mt-2 inline-flex w-full min-h-[44px] items-center justify-center rounded-[9px] bg-white text-slate-900 border border-slate-200 px-[14px] py-[9px] text-[13.5px] font-bold cursor-pointer transition-[transform,box-shadow,background-color,border-color] duration-150 ease-out hover:-translate-y-px hover:shadow-[0_6px_16px_-8px_rgba(15,23,42,0.35)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        {{ (copiedStep() === i ? 'HobbyGuideModalPromptCopiedButtonLabel' : 'HobbyGuideModalCopyPromptButtonLabel') | translate }}
                      </button>
                      @if (step.noteHtml; as noteHtml) {
                        <p class="rich-text mt-2 text-[15px] text-slate-600 leading-[1.55]" [innerHTML]="noteHtml"></p>
                      }
                    }
                    @for (ref of step.refs ?? []; track ref.url) {
                      <p class="mt-0.5 block text-sm text-slate-600 leading-[1.55]">Butuh contoh? 
                        <a [href]="ref.url" target="_blank" rel="noopener noreferrer" class="text-indigo-800 font-bold underline decoration-indigo-200 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">{{ ref.title }} →</a> <span class="text-slate-600">({{ ref.what }})</span>
                      </p>
                    }
                    <span class="mt-1 flex items-center justify-end gap-3">
                      @if (i < doneCount()) {
                        <span class="text-sm text-indigo-800 font-extrabold">✓ {{ 'HobbyGuideModalStepDoneLabel' | translate }}</span>
                        <button
                          type="button"
                          [attr.data-unmark]="i"
                          (click)="unmark(i); $event.stopPropagation()"
                          class="text-slate-600 text-sm font-bold underline cursor-pointer px-1 py-1.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                        >
                          {{ 'HobbyGuideModalStepUndoButtonLabel' | translate }}
                        </button>
                      } @else {
                        <button
                          type="button"
                          [attr.data-mark-done]="i"
                          (click)="markDone(i); $event.stopPropagation()"
                          class="text-indigo-800 text-[14.5px] font-extrabold cursor-pointer px-1 py-1.5 min-h-[44px] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                        >
                          ✓ {{ 'HobbyGuideModalStepMarkDoneButtonLabel' | translate }}
                        </button>
                      }
                    </span>
                    </span>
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
                <div class="mt-3 border border-slate-200 rounded-[10px] px-3 py-2.5 bg-white">
                  <p class="text-[13.5px] text-slate-600 leading-[1.45]">
                    <b class="text-slate-900">{{ 'HobbyGuideModalShowcaseMomentLabel' | translate }}</b>{{ ' ' }}<span class="rich-text" [innerHTML]="showcaseMomentHtml"></span>
                  </p>
                </div>
              }
            </div>
          }
        </div>

        @if (!guideOpen()) {
          <div class="mt-2.5 shrink-0 border-t border-slate-200 pt-3 mr-5 sm:mr-6">
            <button
              type="button"
              (click)="openGuide()"
              class="inline-flex w-full items-center justify-center rounded-[10px] bg-indigo-600 px-[18px] py-2.5 min-h-[44px] text-[15px] font-bold text-white transition-[transform,box-shadow,background-color] duration-150 ease-out hover:bg-indigo-700 hover:-translate-y-px hover:shadow-[0_6px_16px_-8px_rgba(15,23,42,0.35)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
            >
              {{ startButtonLabelKey() | translate: { done: doneCount(), total: steps().length } }}
            </button>
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HobbyGuideModalComponent implements OnInit, OnDestroy {
  private readonly hostRef = inject(ElementRef);
  readonly hobby = input.required<HobbyTrack>();
  readonly closeModal = output<void>();

  protected readonly guideOpen = signal(false);
  protected readonly reading = signal(0);
  protected readonly doneCount = signal(0);
  protected readonly copiedStep = signal(-1);
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');
  private readonly scrollBody = viewChild<ElementRef<HTMLElement>>('scrollBody');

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
    // Posisi baca awal prototipe: langkah pertama yang belum selesai,
    // atau langkah terakhir bila semuanya sudah selesai.
    this.reading.set(
      this.doneCount() >= this.steps().length
        ? Math.max(0, this.steps().length - 1)
        : this.doneCount()
    );
    document.body.style.overflow = 'hidden';
    setTimeout(() => this.closeButton()?.nativeElement.focus({ preventScroll: true }));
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

  protected startButtonLabelKey(): string {
    if (this.doneCount() <= 0) {
      return 'HobbyGuideModalStartButtonLabel';
    }
    return this.doneCount() >= this.steps().length
      ? 'HobbyGuideModalViewGuideButtonLabel'
      : 'HobbyGuideModalContinueButtonLabel';
  }

  protected openGuide(): void {
    this.guideOpen.set(true);
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(
      () => {
        const body = this.scrollBody()?.nativeElement;
        const step = (this.hostRef.nativeElement as HTMLElement).querySelector<HTMLElement>(
          `[data-step-index="${this.reading()}"]`
        );
        if (body && step && typeof body.scrollTo === 'function') {
          const top =
            body.scrollTop +
            (step.getBoundingClientRect().top - body.getBoundingClientRect().top) -
            12;
          body.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
        }
      },
      reduced ? 0 : 280
    );
  }

  protected onStepKeydown(event: KeyboardEvent, index: number): void {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.reading.set(index);
    }
  }

  onCloseRequested(): void {
    this.closeModal.emit();
  }

  // Tandai selesai hanya alat bantu, bukan gerbang. Menandai langkah n
  // menyelesaikan 1 sampai n, membatalkan n mengembalikan n dan sesudahnya.
  protected markDone(index: number): void {
    this.saveDoneCount(index + 1);
    this.refocusStepAction(index);
  }

  protected unmark(index: number): void {
    this.saveDoneCount(index);
    this.refocusStepAction(index);
  }

  private refocusStepAction(index: number): void {
    setTimeout(() => {
      (this.hostRef.nativeElement as HTMLElement)
        .querySelector<HTMLElement>(`[data-mark-done="${index}"], [data-unmark="${index}"]`)
        ?.focus({ preventScroll: true });
    });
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
