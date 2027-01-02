import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { HobbyCardComponent } from './hobby-card.component';
import { HobbyTrack } from '@core/models/hobby-track.model';

describe('HobbyCardComponent', () => {
  let fixture: ComponentFixture<HobbyCardComponent>;
  let component: HobbyCardComponent;

  const mockHobby: HobbyTrack = {
    id: 'micro_saas',
    titleKey: 'Micro-SaaS Developer',
    name: 'Micro-SaaS Developer',
    category: 'ai-data',
    categoryLabel: 'AI & Data',
    difficultyLevel: 'BEGINNER_FRIENDLY',
    badge: 'Ramah Pemula',
    iconName: 'window',
    descriptionHtml: 'Bikin <b>aplikasi sederhana</b> pakai AI.',
    marketCostEstimate: 0,
    marketCostFormatted: 'Rp0',
    marketCostDescriptionKey: 'Bikin aplikasi sederhana pakai AI.',
    zeroCostAlternative: {
      tools: ['HP'],
      guideSummaryKey: 'Ringkasan panduan',
      freeResources: []
    },
    quickSteps: []
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HobbyCardComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(HobbyCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('hobby', mockHobby);
    fixture.detectChanges();
  });

  it('should create the hobby card component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the interest name and description with bold emphasis', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Micro-SaaS Developer');
    expect(element.querySelector('b')?.textContent).toBe('aplikasi sederhana');
    expect(element.querySelector('svg')).toBeTruthy();
  });

  it('should not contain the guide body inside the card since it is moved to a modal', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).not.toContain('Ringkasan panduan');
  });

  it('should render the exact prototype icon per interest, book for microlearning not play', () => {
    const cases: ReadonlyArray<readonly [string, string]> = [
      ['window', 'M6.5 6.5h.01'],
      ['chat', 'M8.5 11h.01'],
      ['store', 'M3 9l1.5-4h15L21 9'],
      ['download', 'M12 3v12'],
      ['sliders', 'M4 6h10'],
      ['network', 'M8.5 7.5 15.5 11'],
      ['monitor', 'M7 21h10'],
      ['book', 'M4 19.5A2.5'],
      ['chart', 'M16 20v-7']
    ];
    for (const [iconName, path] of cases) {
      fixture.componentRef.setInput('hobby', { ...mockHobby, iconName });
      fixture.detectChanges();
      expect((fixture.nativeElement as HTMLElement).innerHTML).toContain(path);
    }
  });

  it('should match prototype card title: 17px weight 700 line-height 1.2 black', () => {
    const title = [...(fixture.nativeElement as HTMLElement).querySelectorAll('span')].find(
      (el) => el.textContent === 'Micro-SaaS Developer' && el.className.includes('text-[17px]')
    ) as HTMLElement;
    expect(title.className).toContain('font-bold');
    expect(title.className).not.toContain('font-extrabold');
    expect(title.className).toContain('leading-[1.2]');
    expect(title.className).toContain('text-black');
  });

  it('should emit openGuide when the whole card is clicked', () => {
    let emittedHobby: HobbyTrack | undefined;
    component.openGuide.subscribe((hobby) => {
      emittedHobby = hobby;
    });

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();

    expect(emittedHobby).toEqual(mockHobby);
  });
});
