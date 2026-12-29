import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { HobbyGuideModalComponent } from './hobby-guide-modal.component';
import { HobbyTrack } from '@core/models/hobby-track.model';

describe('HobbyGuideModalComponent', () => {
  let fixture: ComponentFixture<HobbyGuideModalComponent>;
  let component: HobbyGuideModalComponent;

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
      tools: ['VS Code', 'Chrome'],
      guideSummaryKey: 'hobbies.webDev.zeroSummary',
      freeResources: [{ name: 'StackBlitz', url: 'https://stackblitz.com', isCompletelyFree: true }]
    },
    quickSteps: [
      {
        stepNumber: 1,
        titleKey: 'hobbies.webDev.step1Title',
        estimatedMinutes: 10,
        actionDescriptionKey: 'hobbies.webDev.step1Desc'
      }
    ]
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HobbyGuideModalComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(HobbyGuideModalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('hobby', mockHobby);
    fixture.detectChanges();
  });

  it('should create the hobby guide modal component', () => {
    expect(component).toBeTruthy();
  });

  it('should render modal header with hobby title and close button', () => {
    const element = fixture.nativeElement as HTMLElement;
    const title = element.querySelector('#hobby-guide-modal-title');
    expect(title).toBeTruthy();
    expect(title?.textContent).toContain('hobbies.webDev.title');

    const closeBtn = element.querySelector('button[aria-label="HobbyGuideModalCloseButtonAriaLabel"]');
    expect(closeBtn).toBeTruthy();
  });

  it('should render structured 30-minute quick steps, free tools, and resources in modal body', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('hobbies.webDev.zeroSummary');
    expect(element.textContent).toContain('VS Code');
    expect(element.textContent).toContain('Chrome');
    expect(element.textContent).toContain('hobbies.webDev.step1Title');
    expect(element.textContent).toContain('hobbies.webDev.step1Desc');
    expect(element.textContent).toContain('StackBlitz');
  });

  it('should emit closeModal instantly when header close button is clicked', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    const closeBtn = fixture.nativeElement.querySelector('button[aria-label="HobbyGuideModalCloseButtonAriaLabel"]') as HTMLButtonElement;
    closeBtn.click();
    expect(closed).toBe(true);
  });

  it('should emit closeModal instantly when footer close button is clicked', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    const footerBtn = fixture.nativeElement.querySelector('.bg-slate-50 button') as HTMLButtonElement;
    footerBtn.click();
    expect(closed).toBe(true);
  });

  it('should close when clicking on the backdrop area', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    const backdrop = fixture.nativeElement.querySelector('.fixed.inset-0') as HTMLElement;
    backdrop.click();
    expect(closed).toBe(true);
  });

  it('should close when Escape key is pressed', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(closed).toBe(true);
  });

  it('should NOT close when clicking inside the dialog panel', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    const dialog = fixture.nativeElement.querySelector('[role="dialog"]') as HTMLElement;
    dialog.click();
    expect(closed).toBe(false);
  });
});
