import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, signal, viewChild } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';

type LegalDocumentKey = 'terms' | 'privacy';

interface LegalDocument {
  readonly titleKey: string;
  readonly itemKeys: readonly string[];
}

const LEGAL_DOCUMENTS: Readonly<Record<LegalDocumentKey, LegalDocument>> = {
  terms: {
    titleKey: 'LandingFooterTermsLinkLabel',
    itemKeys: [
      'LegalTermsItem1Label',
      'LegalTermsItem2Label',
      'LegalTermsItem3Label',
      'LegalTermsItem4Label'
    ]
  },
  privacy: {
    titleKey: 'LandingFooterPrivacyLinkLabel',
    itemKeys: [
      'LegalPrivacyItem1Label',
      'LegalPrivacyItem2Label',
      'LegalPrivacyItem3Label',
      'LegalPrivacyItem4Label'
    ]
  }
};

@Component({
  selector: 'app-landing-footer',
  standalone: true,
  imports: [TranslatePipe, SectionRevealDirective],
  host: {
    '(window:keydown.escape)': 'closeLegal()'
  },
  template: `
    <footer appSectionReveal class="border-t border-slate-200 px-4 pt-7 pb-9 min-[641px]:px-[clamp(20px,4vw,56px)] min-[641px]:pt-9 min-[641px]:pb-11" [attr.aria-label]="'LandingFooterAriaLabel' | translate">
      <div class="flex flex-col items-start gap-1 min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-between min-[641px]:gap-5 min-[641px]:flex-wrap">
      <nav class="flex flex-wrap gap-x-7 min-[641px]:gap-x-[22px] min-[641px]:gap-y-1" [attr.aria-label]="'LandingFooterNavAriaLabel' | translate">
        <button
          type="button"
          (click)="openLegal('terms')"
          class="inline-flex items-center min-h-[44px] text-[13.5px] text-slate-500 min-[641px]:text-[15px] min-[641px]:text-slate-600 cursor-pointer hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
        >
          {{ 'LandingFooterTermsLinkLabel' | translate }}
        </button>
        <button
          type="button"
          (click)="openLegal('privacy')"
          class="inline-flex items-center min-h-[44px] text-[13.5px] text-slate-500 min-[641px]:text-[15px] min-[641px]:text-slate-600 cursor-pointer hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
        >
          {{ 'LandingFooterPrivacyLinkLabel' | translate }}
        </button>
      </nav>
      <p class="mt-3.5 text-[13.5px] text-slate-500">{{ 'LandingFooterCopyrightLabel' | translate }}</p>
      </div>
    </footer>

    @if (legalDocument(); as doc) {
      <div
        class="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/55 px-3 py-4 modal-backdrop-animate"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="doc.titleKey | translate"
        (click)="closeLegal()"
      >
        <div
          class="flex max-h-[min(calc(100svh-32px),760px)] w-full max-w-[560px] flex-col rounded-[20px] bg-white py-5 pl-5 min-[641px]:py-6 min-[641px]:pl-6 shadow-xl modal-content-animate"
          (click)="$event.stopPropagation()"
        >
          <div class="flex items-center justify-between gap-4 shrink-0 pr-5 min-[641px]:pr-6">
            <h2 class="min-w-0 text-2xl font-bold text-slate-900">
              {{ doc.titleKey | translate }}
            </h2>
            <button
              #legalCloseButton
              type="button"
              [attr.aria-label]="'HobbyGuideModalCloseButtonAriaLabel' | translate"
              (click)="closeLegal()"
              class="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-lg text-slate-700 transition-colors duration-200 ease-out hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              ✕
            </button>
          </div>
          <ul class="modal-scroll list-disc mt-3.5 pl-5 pr-5 min-[641px]:pr-6 overflow-y-auto overscroll-contain">
            @for (itemKey of doc.itemKeys; track itemKey) {
              <li class="mb-2.5 text-slate-600 leading-[1.6]">{{ itemKey | translate }}</li>
            }
          </ul>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LandingFooterComponent implements OnDestroy {
  protected readonly legalDocument = signal<LegalDocument | null>(null);
  private readonly legalCloseButton = viewChild<ElementRef<HTMLButtonElement>>('legalCloseButton');

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  protected openLegal(key: LegalDocumentKey): void {
    this.legalDocument.set(LEGAL_DOCUMENTS[key]);
    document.body.style.overflow = 'hidden';
    setTimeout(() => this.legalCloseButton()?.nativeElement.focus({ preventScroll: true }));
  }

  protected closeLegal(): void {
    if (this.legalDocument()) {
      this.legalDocument.set(null);
      document.body.style.overflow = '';
    }
  }
}
