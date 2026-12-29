import { Injectable, Signal, signal, computed } from '@angular/core';
import { ValidatedWork } from '@core/models/validated-work.model';

/**
 * Component-scoped facade (bukan providedIn: 'root') yang mengelola state
 * etalase karya: daftar karya tervalidasi, karya hasil simulasi posting baru,
 * dan status buka/tutup modal posting (view-only prototype, tanpa CRUD nyata).
 */
@Injectable()
export class WorkShowcaseFacade {
  readonly isPostingModalOpen = signal(false);
  private readonly simulatedWorks = signal<ValidatedWork[]>([]);
  private worksSource: Signal<readonly ValidatedWork[]> = signal([]);

  readonly allWorks = computed(() => [...this.simulatedWorks(), ...this.worksSource()]);

  bindValidatedWorks(worksSignal: Signal<readonly ValidatedWork[]>): void {
    this.worksSource = worksSignal;
  }

  openPostingModal(): void {
    this.isPostingModalOpen.set(true);
  }

  closePostingModal(): void {
    this.isPostingModalOpen.set(false);
  }

  publishSimulatedWork(work: ValidatedWork): void {
    this.simulatedWorks.update((current) => [work, ...current]);
  }
}
