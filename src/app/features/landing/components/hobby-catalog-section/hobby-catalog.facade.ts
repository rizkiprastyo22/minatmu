import { Injectable, Signal, signal, computed, WritableSignal } from '@angular/core';
import { HobbyCategory, HobbyTrack } from '@core/models/hobby-track.model';
import { HOBBY_CATEGORY_OPTIONS } from '@core/constant/hobby-catalog.constant';
import { countHobbyTracksByCategory, filterHobbyTracksByCategory } from '@core/utils/hobby-filter.util';

/**
 * Component-scoped facade (bukan providedIn: 'root') yang mengelola state signal
 * katalog minat: kategori terpilih, kartu minat yang sedang terbuka panduannya,
 * serta kalkulasi reaktif daftar tersaring dan badge counter per kategori.
 */
@Injectable()
export class HobbyCatalogFacade {
  readonly categoryOptions = HOBBY_CATEGORY_OPTIONS;
  readonly selectedCategory: WritableSignal<HobbyCategory> = signal<HobbyCategory>('all');
  readonly selectedGuideHobby: WritableSignal<HobbyTrack | null> = signal<HobbyTrack | null>(null);
  readonly expandedHobbyId: WritableSignal<string | null> = signal<string | null>(null);

  private hobbyTracksSource: Signal<readonly HobbyTrack[]> = signal([]);

  readonly filteredHobbyTracks = computed(() =>
    filterHobbyTracksByCategory(this.hobbyTracksSource(), this.selectedCategory())
  );

  readonly categoryCounts = computed(() => {
    const tracks = this.hobbyTracksSource();
    return this.categoryOptions.reduce<Record<HobbyCategory, number>>(
      (accumulator, option) => {
        accumulator[option.value] = countHobbyTracksByCategory(tracks, option.value);
        return accumulator;
      },
      {} as Record<HobbyCategory, number>
    );
  });

  bindHobbyTracks(hobbyTracksSignal: Signal<readonly HobbyTrack[]>): void {
    this.hobbyTracksSource = hobbyTracksSignal;
  }

  selectCategory(category: HobbyCategory): void {
    this.selectedCategory.set(category);
  }

  openGuideModal(hobby: HobbyTrack): void {
    this.selectedGuideHobby.set(hobby);
  }

  closeGuideModal(): void {
    this.selectedGuideHobby.set(null);
  }

  toggleExpandedHobby(hobbyId: string): void {
    this.expandedHobbyId.update((current) => (current === hobbyId ? null : hobbyId));
  }
}
