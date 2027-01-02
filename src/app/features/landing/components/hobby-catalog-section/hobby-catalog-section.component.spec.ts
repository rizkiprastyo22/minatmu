import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { HobbyCatalogSectionComponent } from './hobby-catalog-section.component';
import { HobbyCategory, HobbyTrack } from '@core/models/hobby-track.model';

function mockHobby(id: string, category: HobbyCategory, categoryLabel: string): HobbyTrack {
  return {
    id,
    titleKey: `Minat ${id}`,
    name: `Minat ${id}`,
    category,
    categoryLabel,
    difficultyLevel: 'BEGINNER_FRIENDLY',
    badge: 'Ramah Pemula',
    iconName: 'window',
    descriptionHtml: `Deskripsi ${id}`,
    marketCostEstimate: 0,
    marketCostFormatted: 'Rp0',
    marketCostDescriptionKey: `Deskripsi ${id}`,
    zeroCostAlternative: { tools: [], guideSummaryKey: 'Ringkasan', freeResources: [] },
    quickSteps: []
  };
}

describe('HobbyCatalogSectionComponent', () => {
  let fixture: ComponentFixture<HobbyCatalogSectionComponent>;
  let component: HobbyCatalogSectionComponent;

  const mockHobbyTracks: HobbyTrack[] = [
    mockHobby('satu', 'ai-data', 'AI & Data'),
    mockHobby('dua', 'ai-data', 'AI & Data'),
    mockHobby('tiga', 'business-product', 'Business & Product'),
    mockHobby('empat', 'business-product', 'Business & Product'),
    mockHobby('lima', 'business-product', 'Business & Product'),
    mockHobby('enam', 'ai-data', 'AI & Data'),
    mockHobby('tujuh', 'ai-data', 'AI & Data'),
    mockHobby('delapan', 'visual-design', 'Visual Design'),
    mockHobby('sembilan', 'education-language', 'Education & Language'),
    mockHobby('sepuluh', 'business-product', 'Business & Product')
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

  it('should render the section with id "daftar-minat" for the hero scroll anchor', () => {
    expect(fixture.nativeElement.querySelector('#daftar-minat')).toBeTruthy();
  });

  it('should render only the first 5 hobby cards by default without a category filter', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-category-filter')).toBeNull();
    expect(element.querySelectorAll('app-hobby-card').length).toBe(5);
    expect(element.textContent).toContain('HobbyCatalogShowMoreButtonLabel');
  });

  it('should show all 10 hobby cards grouped in 4 categories after the show-more button', () => {
    const buttons: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('button'));
    const showMore = buttons.find((button) =>
      button.textContent?.includes('HobbyCatalogShowMoreButtonLabel')
    );
    showMore?.click();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('app-hobby-card').length).toBe(10);
    const groupHeadings = Array.from(element.querySelectorAll('h3')).map((h) => h.textContent?.trim());
    expect(groupHeadings).toEqual([
      'AI & Data',
      'Business & Product',
      'Visual Design',
      'Education & Language'
    ]);
    expect(element.textContent).toContain('HobbyCatalogShowLessButtonLabel');
  });

  it('should open the hobby guide modal dialog when a card is clicked', () => {
    expect(fixture.nativeElement.querySelector('app-hobby-guide-modal')).toBeFalsy();

    const firstCardButton = fixture.nativeElement.querySelector('app-hobby-card button') as HTMLButtonElement;
    firstCardButton.click();
    fixture.detectChanges();

    const modal = fixture.nativeElement.querySelector('app-hobby-guide-modal') as HTMLElement;
    expect(modal).toBeTruthy();
    // Modal fixed tidak boleh di dalam section ber-transform reveal,
    // kalau tidak ia terkurung di section dan terpotong di layar HP.
    expect(modal.closest('#daftar-minat')).toBeNull();

    component['facade'].closeGuideModal();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-hobby-guide-modal')).toBeFalsy();
  });
});
