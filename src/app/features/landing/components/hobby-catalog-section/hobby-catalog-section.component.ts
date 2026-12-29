import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HobbyTrack } from '@core/models/hobby-track.model';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';
import { CategoryFilterComponent } from '../category-filter/category-filter.component';
import { HobbyCardComponent } from '../hobby-card/hobby-card.component';
import { HobbyGuideModalComponent } from '../hobby-guide-modal/hobby-guide-modal.component';
import { HobbyCatalogFacade } from './hobby-catalog.facade';

@Component({
  selector: 'app-hobby-catalog-section',
  standalone: true,
  imports: [
    TranslatePipe,
    SectionRevealDirective,
    CategoryFilterComponent,
    HobbyCardComponent,
    HobbyGuideModalComponent
  ],
  providers: [HobbyCatalogFacade],
  template: `
    <section id="daftar-minat" appSectionReveal [sectionMode]="'interest'" class="flex flex-col gap-10 lg:gap-12 px-4 lg:px-8 py-16 lg:py-24 max-w-5xl mx-auto w-full">
      <div class="flex flex-col gap-2 text-center max-w-xl mx-auto">
        <h2 class="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
          {{ 'HobbyCatalogSectionTitleHeader' | translate }}
        </h2>
        <p class="text-sm lg:text-base text-slate-600">
          {{ 'HobbyCatalogSectionSubtitleDescription' | translate }}
        </p>
      </div>

      <app-category-filter
        [options]="facade.categoryOptions"
        [activeCategory]="facade.selectedCategory()"
        [counts]="facade.categoryCounts()"
        (categoryChange)="facade.selectCategory($event)"
      />

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        @for (hobby of facade.filteredHobbyTracks(); track hobby.id) {
          <app-hobby-card
            [hobby]="hobby"
            (openGuide)="facade.openGuideModal($event)"
          />
        }
      </div>

      @if (facade.selectedGuideHobby(); as activeHobby) {
        <app-hobby-guide-modal
          [hobby]="activeHobby"
          (closeModal)="facade.closeGuideModal()"
        />
      }
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HobbyCatalogSectionComponent {
  readonly hobbyTracks = input.required<HobbyTrack[]>();

  protected readonly facade = inject(HobbyCatalogFacade);

  constructor() {
    this.facade.bindHobbyTracks(this.hobbyTracks);
  }
}
