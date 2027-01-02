import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { WorkShowcaseComponent } from './work-showcase.component';
import { ValidatedWork } from '@core/models/validated-work.model';

function mockWork(id: string, roleLabel: string, title: string): ValidatedWork {
  return {
    id,
    hobbyId: id,
    hobbyTitleKey: roleLabel,
    roleLabel,
    title,
    description: `Deskripsi ${title}`,
    thumbnailSvg: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="#EEF2FF"/></svg>',
    thumbnailAlt: `Contoh ${title}`,
    authorName: '',
    photoUrl: '',
    storyProcessKey: `Deskripsi ${title}`,
    founderValidationCommentKey: '',
    publishedAt: '',
    priceFormatted: ''
  };
}

describe('WorkShowcaseComponent', () => {
  let fixture: ComponentFixture<WorkShowcaseComponent>;
  let component: WorkShowcaseComponent;

  const mockValidatedWorks: ValidatedWork[] = [
    mockWork('contoh-karya-1', 'Micro-SaaS Developer', 'Aplikasi sederhana yang sudah publish'),
    mockWork('contoh-karya-2', 'SME Storefront & Brand Builder', 'Halaman jualan usaha kecil'),
    mockWork('contoh-karya-3', 'Interactive Microlearning Designer', 'Video belajar interaktif')
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkShowcaseComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(WorkShowcaseComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('validatedWorks', mockValidatedWorks);
    fixture.detectChanges();
  });

  it('should create the work showcase component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the 3 showcase examples with role, title and description', () => {
    const element = fixture.nativeElement as HTMLElement;
    const cards = element.querySelectorAll('article');
    expect(cards.length).toBe(3);
    expect(element.textContent).toContain('WorkShowcaseSectionTitleHeader');
    expect(cards[0].textContent).toContain('Micro-SaaS Developer');
    expect(cards[0].textContent).toContain('Aplikasi sederhana yang sudah publish');
    expect(cards[1].textContent).toContain('Halaman jualan usaha kecil');
    expect(cards[2].textContent).toContain('Video belajar interaktif');
    expect(cards[0].querySelector('svg')).toBeTruthy();
  });

  it('should render showcase cards that cannot be clicked and give no action', () => {
    const element = fixture.nativeElement as HTMLElement;
    const cards = Array.from(element.querySelectorAll('article'));
    for (const card of cards) {
      expect(card.querySelector('button')).toBeNull();
      expect(card.querySelector('a')).toBeNull();
      expect(card.hasAttribute('tabindex')).toBe(false);
      expect(card.hasAttribute('role')).toBe(false);
      expect(card.className).not.toContain('hover:');
      expect(card.className).not.toContain('cursor-pointer');
    }
    cards[0].click();
    fixture.detectChanges();
    expect(element.querySelector('app-work-posting-modal')).toBeNull();
    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });

  it('should match prototype grid: 2 columns tablet, 3 columns desktop, radius 14 cards', () => {
    const element = fixture.nativeElement as HTMLElement;
    const grid = element.querySelector('article')?.parentElement as HTMLElement;
    expect(grid.className).toContain('min-[641px]:grid-cols-2');
    expect(grid.className).toContain('min-[1025px]:grid-cols-3');
    expect(element.querySelector('article')?.className).toContain('rounded-[14px]');
  });

  it('should NOT render a posting button or public comment input in Release 1.1', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('button')).toBeNull();
    expect(element.querySelector('textarea')).toBeNull();
    expect(element.querySelector('input')).toBeNull();
    expect(element.textContent).not.toContain('Posting Hasil Karyamu');
  });
});
