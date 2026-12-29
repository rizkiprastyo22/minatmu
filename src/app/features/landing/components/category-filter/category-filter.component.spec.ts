import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { CategoryFilterComponent } from './category-filter.component';
import { HOBBY_CATEGORY_OPTIONS } from '@core/constant/hobby-catalog.constant';

describe('CategoryFilterComponent', () => {
  let fixture: ComponentFixture<CategoryFilterComponent>;
  let component: CategoryFilterComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryFilterComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryFilterComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', HOBBY_CATEGORY_OPTIONS);
    fixture.componentRef.setInput('activeCategory', 'all');
    fixture.componentRef.setInput('counts', { all: 6, tech: 1, visual: 1, culinary: 1, audio: 1, writing: 1, craft: 1 });
    fixture.detectChanges();
  });

  it('should create the category filter component', () => {
    expect(component).toBeTruthy();
  });

  it('should render one chip button per category option', () => {
    const buttons = fixture.nativeElement.querySelectorAll('button[role="tab"]');
    expect(buttons.length).toBe(HOBBY_CATEGORY_OPTIONS.length);
  });

  it('should mark the active category chip with aria-selected true', () => {
    const buttons: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('button[role="tab"]'));
    const activeButton = buttons[0];
    expect(activeButton.getAttribute('aria-selected')).toBe('true');
  });

  it('should emit categoryChange with the selected category value on click', () => {
    let emittedCategory: string | undefined;
    component.categoryChange.subscribe((category) => {
      emittedCategory = category;
    });

    const buttons: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('button[role="tab"]'));
    buttons[1].click();

    expect(emittedCategory).toBe('tech');
  });
});
