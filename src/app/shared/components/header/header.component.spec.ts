import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let component: HeaderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the header component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the Loop Karya logo mark', () => {
    const logo = fixture.nativeElement.querySelector('svg[role="img"]') as SVGElement;
    expect(logo).toBeTruthy();
    expect(logo.getAttribute('aria-label')).toBe('LandingBrandLogoAlt');
    expect(logo.querySelectorAll('path').length).toBe(2);
    expect(logo.querySelector('circle')).toBeTruthy();
  });

  it('should render brand text with translate keys', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('LandingBrandPrefix');
    expect(element.textContent).toContain('LandingBrandSuffix');
  });

  it('should NOT render a login button in Release 1.1 without login', () => {
    const element = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(element.querySelectorAll('button'));
    expect(buttons.length).toBe(1);
    expect(element.textContent).not.toContain('Masuk');
  });
});
