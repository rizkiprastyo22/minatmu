import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [TranslatePipe, SectionRevealDirective],
  template: `
    <section class="min-h-[calc(100vh-4rem)] flex items-center justify-center max-w-4xl mx-auto px-4 py-16 text-center">
      <div appSectionReveal [sectionMode]="'hero'" class="flex flex-col items-center gap-6 sm:gap-8 max-w-2xl mx-auto">
        <div class="flex flex-col gap-4 sm:gap-5">
          <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            {{ 'LandingHeroTitleHeader' | translate }}
          </h1>

          <p class="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {{ 'LandingHeroSubtitleDescription' | translate }}
          </p>
        </div>

        <div class="flex justify-center">
          <button
            type="button"
            (click)="onCtaClick()"
            class="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-indigo-600 px-7 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white shadow-sm shadow-indigo-200 transition-all duration-300 ease-out hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-300 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>{{ 'LandingHeroStartButtonLabel' | translate }}</span>
            <svg class="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a.75.75 0 01.75.75v10.638l3.96-4.158a.75.75 0 111.08 1.04l-5.25 5.5a.75.75 0 01-1.08 0l-5.25-5.5a.75.75 0 111.08-1.04l3.96 4.158V3.75A.75.75 0 0110 3z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSectionComponent {
  readonly ctaClick = output<void>();

  onCtaClick(): void {
    const section = document.getElementById('daftar-minat');
    if (section) {
      this.smoothScrollTo(section, 100);
    }
    this.ctaClick.emit();
  }

  /**
   * Smooth luxurious scroll pacing (800-1000ms) with cubic-bezier(0.22, 1, 0.36, 1) easeOut
   */
  private smoothScrollTo(target: HTMLElement, duration = 900): void {
    const targetPosition = target.getBoundingClientRect().top + window.scrollY;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    let startTime: number | null = null;

    // Cubic-bezier(0.22, 1, 0.36, 1) approximation
    const easeOutCubicBezier = (t: number): number => {
      return 1 - Math.pow(1 - t, 3.5);
    };

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = easeOutCubicBezier(progress);

      window.scrollTo(0, startPosition + distance * ease);

      if (elapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  }
}
