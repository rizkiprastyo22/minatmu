import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HobbyTrack } from '@core/models/hobby-track.model';
import { ValidatedWork } from '@core/models/validated-work.model';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';
import { WorkPostingModalComponent } from '../work-posting-modal/work-posting-modal.component';
import { WorkShowcaseFacade } from './work-showcase.facade';

@Component({
  selector: 'app-work-showcase',
  standalone: true,
  imports: [TranslatePipe, SectionRevealDirective, WorkPostingModalComponent],
  providers: [WorkShowcaseFacade],
  template: `
    <section id="etalase-karya" appSectionReveal [sectionMode]="'showcase'" class="flex flex-col gap-10 lg:gap-12 px-4 lg:px-8 py-16 lg:py-24 max-w-5xl mx-auto w-full">
      <div class="flex flex-col items-center gap-3 text-center max-w-xl mx-auto">
        <h2 class="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
          {{ 'WorkShowcaseSectionTitleHeader' | translate }}
        </h2>
        <p class="text-sm lg:text-base text-slate-600">
          {{ 'WorkShowcaseSectionSubtitleDescription' | translate }}
        </p>
        <span class="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          {{ 'WorkShowcaseZeroPublicCommentNoticeLabel' | translate }}
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        @for (work of facade.allWorks(); track work.id) {
          <article class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <img
              [src]="work.photoUrl"
              [alt]="('WorkShowcaseIllustrationAltPrefix' | translate) + ' ' + (work.hobbyTitleKey | translate)"
              class="h-40 w-full rounded-xl object-cover"
              loading="lazy"
            />
            <div class="flex flex-col gap-1">
              <span class="inline-flex w-fit items-center rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                {{ work.hobbyTitleKey | translate }}
              </span>
              <h3 class="text-sm font-bold text-slate-900">
                {{ 'WorkShowcaseAuthorPrefixLabel' | translate }} {{ work.authorName }}
              </h3>
            </div>

            <p class="text-sm text-slate-600 leading-relaxed">{{ work.storyProcessKey | translate }}</p>

            @if (work.externalLink) {
              <a
                [href]="work.externalLink"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 underline decoration-indigo-200 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              >
                {{ 'WorkShowcaseExternalLinkLabel' | translate }}
              </a>
            }

            <div class="flex flex-col gap-1.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
              <span class="inline-flex w-fit items-center gap-1 text-xs font-bold uppercase tracking-wide text-amber-700">
                {{ 'WorkShowcaseFounderBadgeLabel' | translate }}
              </span>
              <p class="text-sm text-amber-900 leading-relaxed">{{ work.founderValidationCommentKey | translate }}</p>
            </div>
          </article>
        }
      </div>

      <div class="flex justify-center">
        <button
          type="button"
          (click)="facade.openPostingModal()"
          class="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 min-h-[48px] text-sm lg:text-base font-semibold text-white shadow-sm shadow-indigo-200 transition-all duration-300 ease-out hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-300 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
        >
          {{ 'WorkShowcasePostButtonLabel' | translate }}
        </button>
      </div>

      @if (facade.isPostingModalOpen()) {
        <app-work-posting-modal
          [hobbyOptions]="hobbyTracks()"
          (closeModal)="facade.closePostingModal()"
          (workPublished)="onWorkPublished($event)"
        />
      }
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkShowcaseComponent {
  readonly validatedWorks = input.required<ValidatedWork[]>();
  readonly hobbyTracks = input.required<HobbyTrack[]>();

  protected readonly facade = inject(WorkShowcaseFacade);

  constructor() {
    this.facade.bindValidatedWorks(this.validatedWorks);
  }

  onWorkPublished(work: ValidatedWork): void {
    this.facade.publishSimulatedWork(work);
    this.facade.closePostingModal();
  }
}
