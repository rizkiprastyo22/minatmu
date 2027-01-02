import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SectionRevealDirective } from './section-reveal.directive';

@Component({
  standalone: true,
  imports: [SectionRevealDirective],
  template: `
    <div appSectionReveal [revealDelay]="100" [revealThreshold]="0.1" [revealDistance]="'24px'">
      Content
    </div>
  `
})
class TestHostComponent {}

describe('SectionRevealDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let element: HTMLElement;
  let observerCallback: IntersectionObserverCallback;
  let observeSpy: any;
  let unobserveSpy: any;
  let disconnectSpy: any;

  beforeEach(async () => {
    observeSpy = vi.fn();
    unobserveSpy = vi.fn();
    disconnectSpy = vi.fn();

    class MockIntersectionObserver implements IntersectionObserver {
      readonly root: Element | Document | null = null;
      readonly rootMargin: string = '';
      readonly thresholds: ReadonlyArray<number> = [];

      constructor(callback: IntersectionObserverCallback) {
        observerCallback = callback;
      }

      observe = observeSpy;
      unobserve = unobserveSpy;
      disconnect = disconnectSpy;
      takeRecords = vi.fn().mockReturnValue([]);
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    await TestBed.configureTestingModule({
      imports: [TestHostComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    element = fixture.nativeElement.querySelector('div') as HTMLElement;
  });

  it('should initialize element with hidden fade-in starting styles and register observer', () => {
    expect(element.style.opacity).toBe('0');
    expect(element.style.transform).toBe('translate3d(0, 24px, 0)');
    expect(element.style.transitionDelay).toBe('100ms');
    expect(observeSpy).toHaveBeenCalledWith(element);
  });

  it('should reveal element on sneak-peek intersection and unobserve target (trigger-once, no fade-out)', () => {
    observerCallback(
      [
        {
          isIntersecting: true,
          target: element
        } as unknown as IntersectionObserverEntry
      ],
      {} as IntersectionObserver
    );

    expect(element.style.opacity).toBe('1');
    expect(element.style.transform).toBe('translate3d(0, 0, 0)');
    expect(unobserveSpy).toHaveBeenCalledWith(element);
  });

  it('should clear transform after the reveal transition so fixed descendants stay in the viewport', () => {
    observerCallback(
      [
        {
          isIntersecting: true,
          target: element
        } as unknown as IntersectionObserverEntry
      ],
      {} as IntersectionObserver
    );
    element.dispatchEvent(new Event('transitionend'));

    expect(element.style.opacity).toBe('1');
    expect(element.style.transform).toBe('none');
    expect(element.style.willChange).toBe('auto');
  });

  it('should clean up observer on destroy', () => {
    fixture.destroy();
    expect(disconnectSpy).toHaveBeenCalled();
  });
});
