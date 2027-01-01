import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';

/** Tinggi header sticky, dipakai sebagai offset scroll ke daftar minat. */
export const LANDING_HEADER_HEIGHT_PX = 65;

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [TranslatePipe, SectionRevealDirective],
  template: `
    <section class="min-h-[calc(100svh-65px)] flex items-center justify-center max-w-[760px] mx-auto px-5 sm:px-6 py-8 sm:py-12 text-center">
      <div appSectionReveal [sectionMode]="'hero'" class="flex flex-col items-center max-w-2xl mx-auto">
        <h1 class="text-[clamp(22px,6vw,28px)] sm:text-[clamp(32px,5.6vw,50px)] font-extrabold tracking-tight text-slate-900 leading-[1.16] sm:leading-[1.08]">
          <span class="block">{{ 'LandingHeroTitleLine1Header' | translate }}</span>
          <span class="block">{{ 'LandingHeroTitleLine2Header' | translate }}</span>
        </h1>

        <p class="mt-3.5 text-[14.5px] sm:text-lg text-slate-600 leading-relaxed">
          {{ 'LandingHeroSubtitleDescription' | translate }}
        </p>

        <div class="mt-5 sm:mt-6 w-full sm:w-auto">
          <button
            type="button"
            (click)="onCtaClick()"
            class="inline-flex w-full sm:w-auto items-center justify-center rounded-[14px] bg-indigo-600 px-7 min-h-[52px] text-base font-bold text-white transition-colors duration-200 ease-out hover:bg-indigo-700 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
          >
            {{ 'LandingHeroStartButtonLabel' | translate }}
          </button>
        </div>

        <p class="mt-3 text-[15px] text-slate-600">
          {{ 'LandingHeroTaglinePrefixLabel' | translate }} <b class="text-slate-900">{{ 'LandingHeroTaglineBoldLabel' | translate }}</b>
        </p>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSectionComponent {
  readonly ctaClick = output<void>();

  onCtaClick(): void {
    scrollToInterestList();
    this.ctaClick.emit();
  }
}

/** Scroll ke daftar minat dengan offset header sticky 65px plus jarak napas 24px. */
export function scrollToInterestList(): void {
  const target = document.getElementById('daftar-minat');
  if (!target) {
    return;
  }
  const y = target.getBoundingClientRect().top + window.scrollY - LANDING_HEADER_HEIGHT_PX - 24;
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}
