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
    <section class="min-h-[calc(100svh-65px)] flex flex-col items-center justify-center w-full px-4 py-8 min-[641px]:px-[clamp(20px,4vw,56px)] min-[641px]:py-12 text-center">
        <h1 appSectionReveal class="text-[clamp(22px,6vw,28px)] min-[641px]:text-[clamp(32px,4.2vw,50px)] font-[850] tracking-[-0.02em] text-slate-900 leading-[1.16] min-[641px]:leading-[1.08]">
          <span class="block">{{ 'LandingHeroTitleLine1Header' | translate }}</span>
          <span class="block">{{ 'LandingHeroTitleLine2Header' | translate }}</span>
        </h1>

        <p appSectionReveal [revealDelay]="80" class="mt-3.5 text-[14.5px] leading-[1.5] min-[641px]:text-lg min-[641px]:leading-[1.55] text-slate-600">
          <span class="block">{{ 'LandingHeroSubtitleLine1Description' | translate }}</span>
          <span class="block">{{ 'LandingHeroSubtitleLine2Description' | translate }}</span>
        </p>

        <div appSectionReveal [revealDelay]="160" class="mt-[22px]">
          <button
            type="button"
            (click)="onCtaClick()"
            class="inline-flex items-center justify-center rounded-[10px] bg-indigo-600 px-7 py-3.5 min-h-[52px] text-base font-bold text-white transition-[transform,box-shadow,background-color] duration-150 ease-out hover:bg-indigo-700 hover:-translate-y-px hover:shadow-[0_6px_16px_-8px_rgba(15,23,42,0.35)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
          >
            {{ 'LandingHeroStartButtonLabel' | translate }}
          </button>
        </div>

        <p appSectionReveal [revealDelay]="240" class="mt-3 text-[15px] text-slate-600">
          {{ 'LandingHeroTaglinePrefixLabel' | translate }} <b class="text-slate-900">{{ 'LandingHeroTaglineBoldLabel' | translate }}</b>
        </p>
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

/** Scroll ke daftar minat dengan offset header sticky 65px plus jarak napas 22px. */
export function scrollToInterestList(): void {
  const target = document.getElementById('daftar-minat');
  if (!target) {
    return;
  }
  const y = target.getBoundingClientRect().top + window.scrollY - LANDING_HEADER_HEIGHT_PX - 22;
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}
