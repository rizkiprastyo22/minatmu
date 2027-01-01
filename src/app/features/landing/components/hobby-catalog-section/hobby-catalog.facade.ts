import { Injectable, Signal, signal, computed, WritableSignal } from '@angular/core';
import { HobbyTrack } from '@core/models/hobby-track.model';

export interface HobbyCategoryGroup {
  readonly label: string;
  readonly hobbyTracks: readonly HobbyTrack[];
}

/**
 * Component-scoped facade (bukan providedIn: 'root') yang mengelola state signal
 * katalog minat: 5 kartu pertama, mode tampil semua tergrup per kategori,
 * dan kartu minat yang sedang terbuka panduannya.
 */
@Injectable()
export class HobbyCatalogFacade {
  readonly showAll: WritableSignal<boolean> = signal(false);
  readonly selectedGuideHobby: WritableSignal<HobbyTrack | null> = signal<HobbyTrack | null>(null);

  private hobbyTracksSource: Signal<readonly HobbyTrack[]> = signal([]);

  /** Lima minat pertama yang tampil sebelum tombol lihat lainnya ditekan. */
  readonly featuredHobbyTracks = computed(() => this.hobbyTracksSource().slice(0, 5));

  /** Seluruh minat tergrup per kategori, urutan kategori mengikuti data. */
  readonly groupedHobbyTracks = computed<readonly HobbyCategoryGroup[]>(() => {
    const groups: HobbyCategoryGroup[] = [];
    for (const hobby of this.hobbyTracksSource()) {
      const label = hobby.categoryLabel ?? hobby.category;
      const group = groups.find((item) => item.label === label);
      if (group) {
        (group.hobbyTracks as HobbyTrack[]).push(hobby);
      } else {
        groups.push({ label, hobbyTracks: [hobby] });
      }
    }
    return groups;
  });

  bindHobbyTracks(hobbyTracksSignal: Signal<readonly HobbyTrack[]>): void {
    this.hobbyTracksSource = hobbyTracksSignal;
  }

  toggleShowAll(): void {
    this.showAll.update((value) => !value);
  }

  openGuideModal(hobby: HobbyTrack): void {
    this.selectedGuideHobby.set(hobby);
  }

  closeGuideModal(): void {
    this.selectedGuideHobby.set(null);
  }
}
