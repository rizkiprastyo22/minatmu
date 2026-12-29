import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { HobbyCatalogSectionComponent } from './hobby-catalog-section.component';
import { HobbyTrack } from '@core/models/hobby-track.model';

describe('HobbyCatalogSectionComponent', () => {
  let fixture: ComponentFixture<HobbyCatalogSectionComponent>;
  let component: HobbyCatalogSectionComponent;

  const mockHobbyTracks: HobbyTrack[] = [
    {
      id: 'web-dev',
      titleKey: 'hobbies.webDev.title',
      category: 'tech',
      difficultyLevel: 'BEGINNER_FRIENDLY',
      iconName: 'ic-code',
      marketCostEstimate: 3500000,
      marketCostFormatted: 'Rp 3.500.000+',
      marketCostDescriptionKey: 'hobbies.webDev.marketDesc',
      zeroCostAlternative: { tools: [], guideSummaryKey: 'hobbies.webDev.zeroSummary', freeResources: [] },
      quickSteps: []
    },
    {
      id: 'manual-brew',
      titleKey: 'hobbies.manualBrew.title',
      category: 'culinary',
      difficultyLevel: 'BEGINNER_FRIENDLY',
      iconName: 'ic-coffee',
      marketCostEstimate: 1800000,
      marketCostFormatted: 'Rp 1.800.000+',
      marketCostDescriptionKey: 'hobbies.manualBrew.marketDesc',
      zeroCostAlternative: { tools: [], guideSummaryKey: 'hobbies.manualBrew.zeroSummary', freeResources: [] },
      quickSteps: []
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HobbyCatalogSectionComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(HobbyCatalogSectionComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('hobbyTracks', mockHobbyTracks);
    fixture.detectChanges();
  });

  it('should create the hobby catalog section component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the section with id "daftar-minat" for the hero smooth scroll anchor', () => {
    const section = fixture.nativeElement.querySelector('#daftar-minat');
    expect(section).toBeTruthy();
  });

  it('should render a category filter and all hobby cards by default', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-category-filter')).toBeTruthy();
    expect(element.querySelectorAll('app-hobby-card').length).toBe(2);
  });

  it('should filter the hobby cards reactively when a category chip changes', () => {
    const buttons: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('button[role="tab"]'));
    const techButton = buttons.find((button) => button.textContent?.includes('HobbyCatalogCategoryTechLabel'));
    techButton?.click();
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('app-hobby-card');
    expect(cards.length).toBe(1);
  });

  it('should open the hobby guide modal dialog when a card emits openGuide', () => {
    expect(fixture.nativeElement.querySelector('app-hobby-guide-modal')).toBeFalsy();

    const firstCardButton = fixture.nativeElement.querySelector('app-hobby-card button') as HTMLButtonElement;
    firstCardButton.click();
    fixture.detectChanges();

    const modal = fixture.nativeElement.querySelector('app-hobby-guide-modal');
    expect(modal).toBeTruthy();

    component['facade'].closeGuideModal();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-hobby-guide-modal')).toBeFalsy();
  });
});
