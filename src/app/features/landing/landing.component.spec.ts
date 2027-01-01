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

  it('should render header, hero, catalog, showcase, closing and footer', async () => {
    const fixture = TestBed.createComponent(LandingComponent);
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-hero-section')).toBeTruthy();
    expect(compiled.querySelector('app-hobby-catalog-section')).toBeTruthy();
    expect(compiled.querySelector('app-work-showcase')).toBeTruthy();
    expect(compiled.querySelector('app-closing-section')).toBeTruthy();
    expect(compiled.querySelector('app-landing-footer')).toBeTruthy();
  });

  it('should NOT render login, posting, category filter or public comment elements in Release 1.1', async () => {
    const fixture = TestBed.createComponent(LandingComponent);
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).not.toContain('Masuk');
    expect(compiled.textContent).not.toContain('Posting Hasil Karyamu');
    expect(compiled.querySelector('app-category-filter')).toBeNull();
    expect(compiled.querySelector('app-work-posting-modal')).toBeNull();
    expect(compiled.querySelector('[data-booking]')).toBeNull();
    expect(compiled.querySelector('[data-consultation]')).toBeNull();
    expect(compiled.querySelector('[data-public-comment]')).toBeNull();
  });
});
