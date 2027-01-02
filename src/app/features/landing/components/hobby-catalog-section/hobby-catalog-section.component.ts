import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HobbyTrack } from '@core/models/hobby-track.model';
import { SectionRevealDirective } from '@shared/directives/section-reveal.directive';
import { scrollToInterestList } from '../hero-section/hero-section.component';
import { HobbyCardComponent } from '../hobby-card/hobby-card.component';
import { HobbyGuideModalComponent } from '../hobby-guide-modal/hobby-guide-modal.component';
import { HobbyCatalogFacade } from './hobby-catalog.facade';

@Component({
  selector: 'app-hobby-catalog-section',
  standalone: true,
  imports: [TranslatePipe, SectionRevealDirective, HobbyCardComponent, HobbyGuideModalComponent],
  providers: [HobbyCatalogFacade],
  template: `
    <section id="daftar-minat" appSectionReveal [sectionMode]="'interest'" class="px-4 sm:px-10 lg:px-14 py-11 sm:py-16 w-full">
      <h2 class="text-center text-[22px] sm:text-[clamp(26px,2.6vw,34px)] font-extrabold tracking-tight text-slate-900 leading-[1.18]">
        {{ 'HobbyCatalogSectionTitleHeader' | translate }}
      </h2>
      <p class="text-center text-sm sm:text-base text-slate-600 leading-relaxed max-w-[720px] mx-auto mt-2.5 mb-8">
        {{ 'HobbyCatalogSectionSubtitleDescription' | translate }}
      </p>

      @if (!facade.showAll()) {
        <div class="grid grid-cols-1 gap-3 max-w-[720px] mx-auto">
          @for (hobby of facade.featuredHobbyTracks(); track hobby.id) {
            <app-hobby-card [hobby]="hobby" (openGuide)="facade.openGuideModal($event)" />
          }
        </div>
      } @else {
        <div class="flex flex-col gap-6">
          @for (group of facade.groupedHobbyTracks(); track group.label) {
            <div>
              <h3 class="max-w-[720px] mx-auto mb-2.5 text-[15px] font-extrabold text-slate-900">{{ group.label }}</h3>
              <div class="grid grid-cols-1 gap-3 max-w-[720px] mx-auto">
                @for (hobby of group.hobbyTracks; track hobby.id) {
                  <app-hobby-card [hobby]="hobby" (openGuide)="facade.openGuideModal($event)" />
                }
              </div>
            </div>
          }
        </div>
      }

      <div class="text-center mt-6">
        <button
          type="button"
          (click)="onToggleShowAll()"
          class="inline-flex items-center justify-center rounded-[14px] bg-white text-indigo-800 border border-slate-200 px-[22px] min-h-[48px] font-bold cursor-pointer transition-colors duration-200 ease-out hover:border-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {{ (facade.showAll() ? 'HobbyCatalogShowLessButtonLabel' : 'HobbyCatalogShowMoreButtonLabel') | translate }}
        </button>
      </div>

    </section>

    <!-- Modal wajib di luar section: section memakai transform reveal,
         ancestor ber-transform menjadi containing block bagi elemen fixed
         sehingga modal terkurung di section, bukan di viewport. -->
    @if (facade.selectedGuideHobby(); as activeHobby) {
      <app-hobby-guide-modal [hobby]="activeHobby" (closeModal)="facade.closeGuideModal()" />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HobbyCatalogSectionComponent {
  readonly hobbyTracks = input.required<HobbyTrack[]>();

  protected readonly facade = inject(HobbyCatalogFacade);

  constructor() {
    this.facade.bindHobbyTracks(this.hobbyTracks);
  }

  protected onToggleShowAll(): void {
    this.facade.toggleShowAll();
    requestAnimationFrame(() => scrollToInterestList());
  }
}
