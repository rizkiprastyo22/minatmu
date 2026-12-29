import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { HobbyCardComponent } from './hobby-card.component';
import { HobbyTrack } from '@core/models/hobby-track.model';

describe('HobbyCardComponent', () => {
  let fixture: ComponentFixture<HobbyCardComponent>;
  let component: HobbyCardComponent;

  const mockHobby: HobbyTrack = {
    id: 'web-dev',
    titleKey: 'hobbies.webDev.title',
    category: 'tech',
    difficultyLevel: 'BEGINNER_FRIENDLY',
    iconName: 'ic-code',
    marketCostEstimate: 3500000,
    marketCostFormatted: 'Rp 3.500.000+',
    marketCostDescriptionKey: 'hobbies.webDev.marketDesc',
    zeroCostAlternative: {
      tools: ['VS Code'],
      guideSummaryKey: 'hobbies.webDev.zeroSummary',
      freeResources: [{ name: 'StackBlitz', url: 'https://stackblitz.com', isCompletelyFree: true }]
    },
    quickSteps: [
      { stepNumber: 1, titleKey: 'hobbies.webDev.step1Title', estimatedMinutes: 10, actionDescriptionKey: 'hobbies.webDev.step1Desc' }
    ]
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HobbyCardComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(HobbyCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('hobby', mockHobby);
  });

  it('should create the hobby card component', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should display the market cost comparison against the zero cost value', () => {
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Rp 3.500.000+');
    expect(element.textContent).toContain('HobbyCardZeroCostValueLabel');
  });

  it('should not contain the guide body inside the card since it is moved to a modal', () => {
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).not.toContain('hobbies.webDev.zeroSummary');
    expect(element.textContent).not.toContain('hobbies.webDev.step1Title');
  });

  it('should emit openGuide and toggleExpand when the guide button is clicked', () => {
    fixture.detectChanges();
    let emittedHobby: HobbyTrack | undefined;
    let emittedId: string | undefined;

    component.openGuide.subscribe((hobby) => {
      emittedHobby = hobby;
    });
    component.toggleExpand.subscribe((id) => {
      emittedId = id;
    });

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();

    expect(emittedHobby).toEqual(mockHobby);
    expect(emittedId).toBe('web-dev');
  });
});
