import { Injectable, Signal, signal, computed } from '@angular/core';
import { ValidatedWork } from '@core/models/validated-work.model';

/**
 * Component-scoped facade (bukan providedIn: 'root') yang mengelola state
 * etalase karya: daftar contoh karya yang ditampilkan. Kartu etalase
 * Release 1.1 hanya untuk dilihat, tanpa aksi apa pun.
 */
@Injectable()
export class WorkShowcaseFacade {
  private worksSource: Signal<readonly ValidatedWork[]> = signal([]);

  readonly allWorks = computed(() => [...this.worksSource()]);

  bindValidatedWorks(worksSignal: Signal<readonly ValidatedWork[]>): void {
    this.worksSource = worksSignal;
  }
}
