import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, afterEach, it, expect, vi } from 'vitest';
import { HeroSectionComponent } from './hero-section.component';

describe('HeroSectionComponent', () => {
  let fixture: ComponentFixture<HeroSectionComponent>;
  let component: HeroSectionComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSectionComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(HeroSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    document.getElementById('daftar-minat')?.remove();
    vi.restoreAllMocks();
  });

  it('should create the hero section component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the latest hero title, subtitle, CTA and tagline keys', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('LandingHeroTitleLine1Header');
    expect(el.querySelector('h1')?.textContent).toContain('LandingHeroTitleLine2Header');
    expect(el.textContent).toContain('LandingHeroSubtitleLine1Description');
    expect(el.textContent).toContain('LandingHeroSubtitleLine2Description');
    expect(el.textContent).toContain('LandingHeroStartButtonLabel');
    expect(el.textContent).toContain('LandingHeroTaglineBoldLabel');
  });

  it('should match prototype geometry: 4.2vw title, radius 10 CTA, per-element reveal', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.className).toContain('4.2vw');
    const button = el.querySelector('button') as HTMLButtonElement;
    expect(button.className).toContain('rounded-[10px]');
    expect(button.className).not.toContain('w-full');
    expect(el.querySelectorAll('[appsectionreveal]').length).toBeGreaterThanOrEqual(4);
  });

  it('should emit ctaClick output when start button is clicked', () => {
    let clicked = false;
    component.ctaClick.subscribe(() => {
      clicked = true;
    });

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button).toBeTruthy();
    button.click();

    expect(clicked).toBe(true);
  });

  it('should scroll to the interest list with the 65px header offset', () => {
    const target = document.createElement('section');
    target.id = 'daftar-minat';
    target.getBoundingClientRect = () =>
      ({ top: 500 }) as DOMRect;
    document.body.appendChild(target);
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();

    expect(scrollToSpy).toHaveBeenCalledWith(
      expect.objectContaining({ top: 500 - 65 - 22 })
    );
  });
});
