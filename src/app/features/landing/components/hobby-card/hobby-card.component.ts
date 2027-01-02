import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';
import { HobbyTrack } from '@core/models/hobby-track.model';

const INTEREST_ICONS: Readonly<Record<string, string>> = {
  window: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M6.5 6.5h.01M9.5 6.5h.01"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-4h15L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="12" r="3"/><path d="M8.5 7.5 15.5 11M8.5 16.5 15.5 13"/></svg>',
  monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M7 21h10"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
};

@Component({
  selector: 'app-hobby-card',
  standalone: true,
  imports: [TranslatePipe],
  host: { class: 'block' },
  template: `
    <button
      type="button"
      (click)="onOpenGuide()"
      [attr.aria-label]="'HobbyCardViewDetailAriaLabel' | translate: { name: displayName() }"
      class="w-full text-left bg-white border-2 border-slate-200 rounded-2xl p-4 cursor-pointer transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-indigo-600 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_-12px_rgba(15,23,42,0.28)] active:scale-[0.99] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <span class="flex items-center gap-2.5">
        <span
          class="shrink-0 w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center [&>svg]:w-[22px] [&>svg]:h-[22px]"
          [innerHTML]="iconSvg()"
        ></span>
        <span class="text-[17px] font-bold leading-[1.2] text-black">{{ displayName() }}</span>
      </span>
      @if (hobby().descriptionHtml; as descriptionHtml) {
        <span class="rich-text block text-sm leading-[1.5] text-slate-600 mt-2.5" [innerHTML]="descriptionHtml"></span>
      } @else {
        <span class="block text-sm leading-[1.5] text-slate-600 mt-2.5">{{ hobby().marketCostDescriptionKey | translate }}</span>
      }
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HobbyCardComponent {
  readonly hobby = input.required<HobbyTrack>();
  readonly openGuide = output<HobbyTrack>();

  private readonly sanitizer = inject(DomSanitizer);

  protected displayName(): string {
    return this.hobby().name ?? this.hobby().titleKey;
  }

  protected iconSvg(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(
      INTEREST_ICONS[this.hobby().iconName] ?? INTEREST_ICONS['window']
    );
  }

  protected onOpenGuide(): void {
    this.openGuide.emit(this.hobby());
  }
}
