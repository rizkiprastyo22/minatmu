import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { WorkPostingModalComponent } from './work-posting-modal.component';
import { HobbyTrack } from '@core/models/hobby-track.model';

describe('WorkPostingModalComponent', () => {
  let fixture: ComponentFixture<WorkPostingModalComponent>;
  let component: WorkPostingModalComponent;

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
    }
  ];

  function fillValidForm(): void {
    component.formService.form.setValue({
      authorName: 'Dimas',
      hobbyId: 'web-dev',
      photoUrl: 'assets/images/mock.svg',
      storyProcess: 'Proses mengulik pertama kali selama tiga puluh menit.',
      externalLink: ''
    });
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkPostingModalComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(WorkPostingModalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('hobbyOptions', mockHobbyTracks);
    fixture.detectChanges();
  });

  it('should create the work posting modal component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the required fields: author name, hobby select, photo, story and optional link', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('#authorName')).toBeTruthy();
    expect(element.querySelector('#hobbyId')).toBeTruthy();
    expect(element.querySelector('#photoUrl')).toBeTruthy();
    expect(element.querySelector('#storyProcess')).toBeTruthy();
    expect(element.querySelector('#externalLink')).toBeTruthy();
  });

  it('should display the price summary translation key for the fixed Rp 10.000 fee', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('WorkPostingModalPriceSummaryLabel');
  });

  it('should NOT proceed to the payment step while the form is invalid', () => {
    component.onProceedToPayment();
    fixture.detectChanges();
    expect(component['step']()).toBe('form');
  });

  it('should proceed to the payment simulation step once the form is valid', () => {
    fillValidForm();
    component.onProceedToPayment();
    fixture.detectChanges();
    expect(component['step']()).toBe('payment');
  });

  it('should emit workPublished with a simulated ValidatedWork after confirming payment', () => {
    fillValidForm();
    component.onProceedToPayment();

    let publishedWork: unknown;
    component.workPublished.subscribe((work) => {
      publishedWork = work;
    });

    component.onConfirmPayment();
    fixture.detectChanges();
    expect(component['step']()).toBe('success');

    component.onViewInShowcase();
    expect(publishedWork).toBeTruthy();
  });

  it('should emit closeModal when the close button is clicked', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    const closeButton = fixture.nativeElement.querySelector('button[aria-label]') as HTMLButtonElement;
    closeButton.click();

    expect(closed).toBe(true);
  });
});
