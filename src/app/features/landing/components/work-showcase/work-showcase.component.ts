import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';
import { ValidatedWork } from '@core/models/validated-work.model';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';
import { WorkShowcaseFacade } from './work-showcase.facade';

@Component({
  selector: 'app-work-showcase',
  standalone: true,
  imports: [TranslatePipe, SectionRevealDirective],
  providers: [WorkShowcaseFacade],
  template: `
    <section id="etalase-karya" appSectionReveal [sectionMode]="'showcase'" class="px-4 sm:px-10 lg:px-14 pt-[124px] pb-11 sm:pb-16 w-full">
      <h2 class="text-center text-[22px] sm:text-[clamp(26px,2.6vw,34px)] font-extrabold tracking-tight text-slate-900 leading-[1.18]">
        {{ 'WorkShowcaseSectionTitleHeader' | translate }}
      </h2>
      <p class="text-center text-sm sm:text-base text-slate-600 leading-relaxed max-w-[720px] mx-auto mt-2.5 mb-8">
        {{ 'WorkShowcaseSectionSubtitleDescription' | translate }}
      </p>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-[1080px] mx-auto">
        @for (work of facade.allWorks(); track work.id) {
          <article class="bg-white border border-slate-200 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.06)] overflow-hidden flex flex-col">
            @if (work.thumbnailSvg; as thumbnailSvg) {
              <div
                class="[&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
                role="img"
                [attr.aria-label]="work.thumbnailAlt ?? work.title"
                [innerHTML]="thumbnailHtml(thumbnailSvg)"
              ></div>
            } @else if (work.photoUrl) {
              <img
                [src]="work.photoUrl"
                [alt]="('WorkShowcaseIllustrationAltPrefix' | translate) + ' ' + (work.hobbyTitleKey | translate)"
                class="w-full h-auto block"
                loading="lazy"
              />
            }
            <div class="p-4 flex flex-col gap-2.5">
              <span class="text-xs font-extrabold uppercase tracking-[0.04em] text-slate-500">
                {{ work.roleLabel ?? (work.hobbyTitleKey | translate) }}
              </span>
              <h3 class="text-lg font-bold text-slate-900">
                @if (work.title; as title) {
                  {{ title }}
                } @else {
                  {{ 'WorkShowcaseAuthorPrefixLabel' | translate }} {{ work.authorName }}
                }
              </h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                {{ work.description ?? (work.storyProcessKey | translate) }}
              </p>
              @if (work.founderValidationCommentKey) {
                <div class="flex flex-col gap-1.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                  <span class="text-xs font-bold uppercase tracking-wide text-amber-700">
                    {{ 'WorkShowcaseFounderBadgeLabel' | translate }}
                  </span>
                  <p class="text-sm text-amber-900 leading-relaxed">{{ work.founderValidationCommentKey | translate }}</p>
                </div>
              }
            </div>
          </article>
        }
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkShowcaseComponent {
  readonly validatedWorks = input.required<ValidatedWork[]>();

  protected readonly facade = inject(WorkShowcaseFacade);
  private readonly sanitizer = inject(DomSanitizer);

  constructor() {
    this.facade.bindValidatedWorks(this.validatedWorks);
  }

  protected thumbnailHtml(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }
}
