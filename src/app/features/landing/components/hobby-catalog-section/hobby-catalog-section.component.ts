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
    <section id="daftar-minat" class="px-4 py-11 min-[641px]:px-[clamp(20px,4vw,56px)] min-[641px]:py-16 w-full min-h-[calc(100svh-65px)] flex flex-col justify-center">
      <h2 appSectionReveal class="text-center text-[22px] min-[641px]:text-[clamp(26px,2.6vw,34px)] font-extrabold tracking-[-0.01em] text-slate-900 leading-[1.18] mb-1.5">
        {{ 'HobbyCatalogSectionTitleHeader' | translate }}
      </h2>
      <p appSectionReveal [revealDelay]="80" class="text-center text-base text-slate-600 mb-4">
        {{ 'HobbyCatalogSectionSubtitleDescription' | translate }}
      </p>

      @if (!facade.showAll()) {
        <div class="grid grid-cols-1 gap-3">
          @for (hobby of facade.featuredHobbyTracks(); track hobby.id; let i = $index) {
            <app-hobby-card appSectionReveal [revealDelay]="i < 6 ? i * 70 : 420" [hobby]="hobby" (openGuide)="facade.openGuideModal($event)" />
          }
        </div>
      } @else {
        <div class="flex flex-col gap-6">
          @for (group of facade.groupedHobbyTracks(); track group.label) {
            <div>
              <h3 appSectionReveal class="mb-2.5 text-[15px] font-extrabold tracking-[0.02em] text-slate-900">{{ group.label }}</h3>
              <div class="grid grid-cols-1 gap-3">
                @for (hobby of group.hobbyTracks; track hobby.id; let i = $index) {
                  <app-hobby-card appSectionReveal [revealDelay]="i < 6 ? i * 70 : 420" [hobby]="hobby" (openGuide)="facade.openGuideModal($event)" />
                }
              </div>
            </div>
          }
        </div>
      }

      <div class="text-center mt-[18px]">
        <button
          type="button"
          (click)="onToggleShowAll()"
          class="inline-flex items-center justify-center rounded-[10px] bg-white text-slate-900 border border-slate-200 px-[18px] py-2.5 min-h-[44px] text-[15px] font-bold cursor-pointer transition-[transform,box-shadow,background-color,border-color] duration-150 ease-out hover:-translate-y-px hover:shadow-[0_6px_16px_-8px_rgba(15,23,42,0.35)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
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
