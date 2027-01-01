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
});
