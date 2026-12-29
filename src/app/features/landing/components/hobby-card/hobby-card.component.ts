import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HobbyTrack } from '@core/models/hobby-track.model';
import { HOBBY_DIFFICULTY_LABEL_KEY_MAP } from '@core/constant/hobby-catalog.constant';

@Component({
  selector: 'app-hobby-card',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <article class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-shadow duration-300 ease-out hover:shadow-md">
      <div class="flex items-start gap-4">
        <div class="shrink-0 w-12 h-12 rounded-xl overflow-hidden bg-indigo-50 flex items-center justify-center p-1.5">
          <img
            [src]="'assets/icons/' + hobby().iconName + '.svg'"
            [alt]="('HobbyCardIllustrationAltPrefix' | translate) + ' ' + (hobby().titleKey | translate)"
            class="w-full h-full object-contain"
            width="48"
            height="48"
            loading="lazy"
          />
        </div>
        <div class="flex-1 min-w-0 flex flex-col gap-1.5">
          <h3 class="text-base lg:text-lg font-bold text-slate-900">{{ hobby().titleKey | translate }}</h3>
          <span class="inline-flex w-fit items-center rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
            {{ difficultyLabelKey() | translate }}
          </span>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div class="flex flex-col gap-1 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <span class="text-xs font-semibold text-slate-500">{{ 'HobbyCardMarketCostLabel' | translate }}</span>
          <span class="text-sm font-bold text-slate-600 line-through decoration-slate-400">{{ hobby().marketCostFormatted }}</span>
        </div>
        <div class="flex flex-col gap-1 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
          <span class="text-xs font-semibold text-emerald-700">{{ 'HobbyCardZeroCostLabel' | translate }}</span>
          <span class="text-sm font-bold text-emerald-700">{{ 'HobbyCardZeroCostValueLabel' | translate }}</span>
        </div>
      </div>

      <p class="text-sm text-slate-600 leading-relaxed">{{ hobby().marketCostDescriptionKey | translate }}</p>

      <button
        type="button"
        (click)="onOpenGuide()"
        class="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-indigo-700 transition-colors duration-200 ease-out hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
      >
        {{ 'HobbyCardViewGuideButtonLabel' | translate }}
      </button>
    </article>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HobbyCardComponent {
  readonly hobby = input.required<HobbyTrack>();
  readonly openGuide = output<HobbyTrack>();
  readonly toggleExpand = output<string>();

  protected difficultyLabelKey(): string {
    return HOBBY_DIFFICULTY_LABEL_KEY_MAP[this.hobby().difficultyLevel];
  }

  protected onOpenGuide(): void {
    this.openGuide.emit(this.hobby());
    this.toggleExpand.emit(this.hobby().id);
  }
}
