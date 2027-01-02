import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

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
  imports: [TranslatePipe],
  host: {
    '(window:keydown.escape)': 'closeLegal()'
  },
  template: `
    <footer class="border-t border-slate-200 px-4 sm:px-10 lg:px-14 pt-7 sm:pt-9 pb-9 sm:pb-11" [attr.aria-label]="'LandingFooterAriaLabel' | translate">
      <nav class="flex gap-6 flex-wrap" [attr.aria-label]="'LandingFooterNavAriaLabel' | translate">
        <button
          type="button"
          (click)="openLegal('terms')"
          class="py-2.5 min-h-[44px] text-slate-600 font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
        >
          {{ 'LandingFooterTermsLinkLabel' | translate }}
        </button>
        <button
          type="button"
          (click)="openLegal('privacy')"
          class="py-2.5 min-h-[44px] text-slate-600 font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
        >
          {{ 'LandingFooterPrivacyLinkLabel' | translate }}
        </button>
      </nav>
      <p class="mt-3.5 text-[13.5px] text-slate-500">{{ 'LandingFooterCopyrightLabel' | translate }}</p>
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
          class="flex max-h-[min(calc(100svh-32px),760px)] w-full max-w-[560px] flex-col rounded-[20px] bg-white py-5 pl-5 sm:py-6 sm:pl-6 shadow-xl modal-content-animate"
          (click)="$event.stopPropagation()"
        >
          <div class="flex items-center justify-between gap-4 border-b border-slate-200 pb-3 mb-3 shrink-0 pr-5 sm:pr-6">
            <h2 class="text-[clamp(19px,2.2vw,24px)] font-bold leading-[1.25] text-slate-900">
              {{ doc.titleKey | translate }}
            </h2>
            <button
              type="button"
              [attr.aria-label]="'HobbyGuideModalCloseButtonAriaLabel' | translate"
              (click)="closeLegal()"
              class="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-lg text-slate-700 transition-colors duration-200 ease-out hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              ✕
            </button>
          </div>
          <ul class="modal-scroll list-disc pl-5 pr-5 sm:pr-6 overflow-y-auto overscroll-contain">
            @for (itemKey of doc.itemKeys; track itemKey) {
              <li class="mb-2.5 text-slate-600 leading-relaxed">{{ itemKey | translate }}</li>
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

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  protected openLegal(key: LegalDocumentKey): void {
    this.legalDocument.set(LEGAL_DOCUMENTS[key]);
    document.body.style.overflow = 'hidden';
  }

  protected closeLegal(): void {
    if (this.legalDocument()) {
      this.legalDocument.set(null);
      document.body.style.overflow = '';
    }
  }
}
