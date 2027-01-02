import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';
import { scrollToInterestList } from '../hero-section/hero-section.component';

@Component({
  selector: 'app-closing-section',
  standalone: true,
  imports: [TranslatePipe, SectionRevealDirective],
  template: `
    <section class="px-0 py-24 min-[641px]:px-[clamp(20px,4vw,56px)] text-center flex flex-col items-center">
      <h2 appSectionReveal class="w-full whitespace-nowrap text-[min(22px,5.87vw)] min-[641px]:text-[clamp(26px,2.6vw,34px)] font-extrabold tracking-[-0.01em] text-slate-900 leading-[1.18] mb-2.5">
        {{ 'LandingClosingTitleHeader' | translate }}
      </h2>
      <p appSectionReveal [revealDelay]="80" class="px-4 text-base text-slate-600 leading-[1.55] mb-7">
        {{ 'LandingClosingSubtitleDescription' | translate }}
      </p>
      <button
        type="button"
        (click)="onCtaClick()"
        appSectionReveal [revealDelay]="160" class="inline-flex items-center justify-center rounded-[10px] bg-indigo-600 px-7 py-3.5 min-h-[52px] text-base font-bold text-white transition-[transform,box-shadow,background-color] duration-150 ease-out hover:bg-indigo-700 hover:-translate-y-px hover:shadow-[0_6px_16px_-8px_rgba(15,23,42,0.35)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
      >
        {{ 'LandingHeroStartButtonLabel' | translate }}
      </button>
      <p appSectionReveal [revealDelay]="240" class="mt-3 text-[15px] text-slate-600">
        {{ 'LandingClosingNotePrefixLabel' | translate }} <b>{{ 'LandingClosingNoteBoldLabel' | translate }}</b>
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
