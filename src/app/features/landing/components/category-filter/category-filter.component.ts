import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HobbyCategory } from '@core/models/hobby-track.model';
import { HobbyCategoryOption } from '@core/constant/hobby-catalog.constant';

@Component({
  selector: 'app-category-filter',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <div class="flex flex-wrap justify-center gap-2.5" role="tablist">
      @for (option of options(); track option.value) {
        <button
          type="button"
          role="tab"
          [attr.aria-selected]="activeCategory() === option.value"
          (click)="categoryChange.emit(option.value)"
          class="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 min-h-[44px] text-sm font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          [class.bg-indigo-600]="activeCategory() === option.value"
          [class.text-white]="activeCategory() === option.value"
          [class.border-indigo-600]="activeCategory() === option.value"
          [class.bg-white]="activeCategory() !== option.value"
          [class.text-slate-700]="activeCategory() !== option.value"
          [class.border-slate-200]="activeCategory() !== option.value"
          [class.hover:border-indigo-300]="activeCategory() !== option.value"
        >
          <span>{{ option.labelKey | translate }}</span>
          <span
            class="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded-full text-xs font-bold"
            [class.bg-white/20]="activeCategory() === option.value"
            [class.bg-indigo-50]="activeCategory() !== option.value"
            [class.text-indigo-700]="activeCategory() !== option.value"
          >
            {{ counts()[option.value] }}
          </span>
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryFilterComponent {
  readonly options = input.required<readonly HobbyCategoryOption[]>();
  readonly activeCategory = input.required<HobbyCategory>();
  readonly counts = input.required<Record<HobbyCategory, number>>();
  readonly categoryChange = output<HobbyCategory>();
}
