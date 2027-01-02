import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TranslatePipe],
  host: {
    class: 'sticky top-0 z-50 block w-full'
  },
  template: `
    <header class="w-full bg-white border-b border-slate-200">
      <div class="w-full px-4 min-[641px]:px-[clamp(20px,4vw,56px)] h-[65px] flex items-center">
        <button
          type="button"
          (click)="scrollTop()"
          [attr.aria-label]="'LandingBrandHomeAriaLabel' | translate"
          class="flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
        >
          <svg
            class="w-[27px] h-[27px] shrink-0"
            viewBox="60 60 280 280"
            role="img"
            [attr.aria-label]="'LandingBrandLogoAlt' | translate"
          >
            <path d="M 109 252 A 105 105 0 0 1 249 107" fill="none" stroke="#4F46E5" stroke-width="50" stroke-linecap="round" />
            <path d="M 293 151 A 105 105 0 0 1 151 293" fill="none" stroke="#0F766E" stroke-width="50" stroke-linecap="round" />
            <circle cx="274" cy="126" r="27" fill="#FBBF24" />
          </svg>
          <span class="text-lg font-extrabold tracking-[-0.01em]">
            <span class="text-indigo-600">{{ 'LandingBrandPrefix' | translate }}</span><span class="text-teal-700">{{ 'LandingBrandSuffix' | translate }}</span>
          </span>
        </button>
      </div>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
