import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HobbyCatalogService } from '@core/services/api/hobby-catalog.service';
import { ValidatedWorkService } from '@core/services/api/validated-work.service';
import { HobbyTrack } from '@core/models/hobby-track.model';
import { ValidatedWork } from '@core/models/validated-work.model';
import { HeaderComponent } from '@shared/components/header/header.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { HobbyCatalogSectionComponent } from './components/hobby-catalog-section/hobby-catalog-section.component';
import { WorkShowcaseComponent } from './components/work-showcase/work-showcase.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [HeaderComponent, HeroSectionComponent, HobbyCatalogSectionComponent, WorkShowcaseComponent],
  template: `
    <div class="min-h-[100dvh] flex flex-col bg-slate-50 text-slate-800 selection:bg-indigo-500 selection:text-white">
      <app-header />
      <main class="flex-1">
        <app-hero-section />
        <app-hobby-catalog-section [hobbyTracks]="hobbyTracks()" />
        <app-work-showcase [validatedWorks]="validatedWorks()" [hobbyTracks]="hobbyTracks()" />
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LandingComponent {
  private readonly hobbyCatalogService = inject(HobbyCatalogService);
  private readonly validatedWorkService = inject(ValidatedWorkService);

  readonly hobbyTracks = toSignal(this.hobbyCatalogService.getHobbyTracks(), {
    initialValue: [] as HobbyTrack[]
  });

  readonly validatedWorks = toSignal(this.validatedWorkService.getValidatedWorks(), {
    initialValue: [] as ValidatedWork[]
  });
}
