import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { LandingFooterComponent } from './landing-footer.component';

describe('LandingFooterComponent', () => {
  let fixture: ComponentFixture<LandingFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingFooterComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(LandingFooterComponent);
    fixture.detectChanges();
  });

  function buttonByText(text: string): HTMLButtonElement {
    const buttons: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('button'));
    const found = buttons.find((button) => button.textContent?.includes(text));
    if (!found) {
      throw new Error(`Button not found: ${text}`);
    }
    return found;
  }

  it('should render terms, privacy and copyright keys', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('LandingFooterTermsLinkLabel');
    expect(element.textContent).toContain('LandingFooterPrivacyLinkLabel');
    expect(element.textContent).toContain('LandingFooterCopyrightLabel');
  });

  it('should match prototype footer: one row on desktop, legal links light on mobile', () => {
    const element = fixture.nativeElement as HTMLElement;
    const main = element.querySelector('footer > div') as HTMLElement;
    expect(main.className).toContain('min-[641px]:flex-row');
    expect(main.className).toContain('min-[641px]:justify-between');
    const link = buttonByText('LandingFooterTermsLinkLabel');
    expect(link.className).toContain('text-[13.5px]');
    expect(link.className).not.toContain('font-semibold');
  });

  it('should open and close the terms legal modal', () => {
    buttonByText('LandingFooterTermsLinkLabel').click();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('[role="dialog"]')).toBeTruthy();
    expect(element.textContent).toContain('LegalTermsItem1Label');
    expect(element.querySelectorAll('li').length).toBe(4);

    const closeBtn = element.querySelector(
      'button[aria-label="HobbyGuideModalCloseButtonAriaLabel"]'
    ) as HTMLButtonElement;
    closeBtn.click();
    fixture.detectChanges();
    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });

  it('should open the privacy legal modal and close it with Escape', () => {
    buttonByText('LandingFooterPrivacyLinkLabel').click();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('LegalPrivacyItem1Label');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });
});
