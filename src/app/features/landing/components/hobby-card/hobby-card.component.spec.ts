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
