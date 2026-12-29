import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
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

  it('should create the hero section component', () => {
    expect(component).toBeTruthy();
  });

  it('should render title and subtitle elements', () => {
    const el = fixture.nativeElement as HTMLElement;
    const heading = el.querySelector('h1');
    const subtitle = el.querySelector('p');

    expect(heading).toBeTruthy();
    expect(subtitle).toBeTruthy();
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
});
