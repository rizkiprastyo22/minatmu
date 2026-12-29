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
    <header class="w-full bg-white border-b border-slate-200/80">
      <div class="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <img
            src="assets/icons/logo.svg"
            [alt]="'LandingBrandLogoAlt' | translate"
            class="w-8 h-8 rounded-lg shadow-sm"
            width="32"
            height="32"
          />
          <span class="text-lg font-semibold tracking-tight text-slate-900">
            {{ 'LandingBrandPrefix' | translate }}<span class="text-indigo-600">{{ 'LandingBrandSuffix' | translate }}</span>
          </span>
        </div>
      </div>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {}
