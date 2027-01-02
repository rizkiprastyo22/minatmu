import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { ClosingSectionComponent } from './closing-section.component';

describe('ClosingSectionComponent', () => {
  let fixture: ComponentFixture<ClosingSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClosingSectionComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(ClosingSectionComponent);
    fixture.detectChanges();
  });

  it('should render the closing title, subtitle, CTA and free note keys', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h2')?.textContent).toContain('LandingClosingTitleHeader');
    expect(element.textContent).toContain('LandingClosingSubtitleDescription');
    expect(element.querySelector('button')?.textContent).toContain('LandingHeroStartButtonLabel');
    expect(element.textContent).toContain('LandingClosingNoteBoldLabel');
  });

  it('should match prototype: CTA content-width centered, radius 10, section padding 96px', () => {
    const element = fixture.nativeElement as HTMLElement;
    const button = element.querySelector('button') as HTMLButtonElement;
    expect(button.className).not.toContain('w-full');
    expect(button.className).toContain('rounded-[10px]');
    expect(element.querySelector('section')?.className).toContain('py-24');
  });

  it('should keep closing title one line edge to edge on mobile like prototype, gratis bold slate', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('section')?.className).toContain('px-0');
    expect(element.querySelector('h2')?.className).toContain('whitespace-nowrap');
    expect(element.querySelector('b')?.className).not.toContain('text-slate-900');
  });
});
