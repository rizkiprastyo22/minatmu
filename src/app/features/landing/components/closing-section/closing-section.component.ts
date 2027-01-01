import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';
import { scrollToInterestList } from '../hero-section/hero-section.component';

@Component({
  selector: 'app-closing-section',
  standalone: true,
  imports: [TranslatePipe, SectionRevealDirective],
  template: `
    <section appSectionReveal [sectionMode]="'showcase'" class="px-4 sm:px-10 lg:px-14 py-24 sm:py-[120px] text-center">
      <h2 class="text-[22px] sm:text-[clamp(26px,2.6vw,34px)] font-extrabold tracking-tight text-slate-900 leading-[1.18]">
        {{ 'LandingClosingTitleHeader' | translate }}
      </h2>
      <p class="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[720px] mx-auto mt-2.5 mb-7">
        {{ 'LandingClosingSubtitleDescription' | translate }}
      </p>
      <button
        type="button"
        (click)="onCtaClick()"
        class="inline-flex w-full sm:w-auto items-center justify-center rounded-[14px] bg-indigo-600 px-7 min-h-[52px] text-base font-bold text-white transition-colors duration-200 ease-out hover:bg-indigo-700 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
      >
        {{ 'LandingHeroStartButtonLabel' | translate }}
      </button>
      <p class="mt-3 text-[15px] text-slate-600">
        {{ 'LandingClosingNotePrefixLabel' | translate }} <b class="text-slate-900">{{ 'LandingClosingNoteBoldLabel' | translate }}</b>
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClosingSectionComponent {
  onCtaClick(): void {
    scrollToInterestList();
  }
}
