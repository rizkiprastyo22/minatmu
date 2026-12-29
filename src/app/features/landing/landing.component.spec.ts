import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { LandingComponent } from './landing.component';

describe('LandingComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideTranslateService()]
    }).compileComponents();
  });

  it('should render header, hero section, hobby catalog and work showcase', async () => {
    const fixture = TestBed.createComponent(LandingComponent);
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-hero-section')).toBeTruthy();
    expect(compiled.querySelector('app-hobby-catalog-section')).toBeTruthy();
    expect(compiled.querySelector('app-work-showcase')).toBeTruthy();
  });

  it('should NOT render any obsolete booking/appointment or public comment elements', async () => {
    const fixture = TestBed.createComponent(LandingComponent);
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[data-booking]')).toBeNull();
    expect(compiled.querySelector('[data-consultation]')).toBeNull();
    expect(compiled.querySelector('[data-public-comment]')).toBeNull();
  });
});
