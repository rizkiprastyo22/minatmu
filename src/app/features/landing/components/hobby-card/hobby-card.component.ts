import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';
import { HobbyTrack } from '@core/models/hobby-track.model';

const INTEREST_ICONS: Readonly<Record<string, string>> = {
  window: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16l-1 4H5L4 7z"/><path d="M5 11v9h14v-9"/><path d="M9 20v-6h6v6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>',
  table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/></svg>',
  flow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 6h9M6 8l4 7.5M18 8l-4 7.5"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>'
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
      class="w-full text-left bg-white border-2 border-slate-200 rounded-2xl p-4 cursor-pointer transition duration-200 ease-out hover:border-indigo-600 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_-12px_rgba(15,23,42,0.28)] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <span class="flex items-center gap-2.5">
        <span
          class="shrink-0 w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center [&>svg]:w-[22px] [&>svg]:h-[22px]"
          [innerHTML]="iconSvg()"
        ></span>
        <span class="text-[17px] font-extrabold text-slate-900">{{ displayName() }}</span>
      </span>
      @if (hobby().descriptionHtml; as descriptionHtml) {
        <span class="rich-text block text-sm leading-relaxed text-slate-600 mt-2.5" [innerHTML]="descriptionHtml"></span>
      } @else {
        <span class="block text-sm leading-relaxed text-slate-600 mt-2.5">{{ hobby().marketCostDescriptionKey | translate }}</span>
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
