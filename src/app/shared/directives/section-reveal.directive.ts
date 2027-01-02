import {
  Directive,
  ElementRef,
  inject,
  input,
  NgZone,
  OnDestroy,
  OnInit
} from '@angular/core';

@Directive({
  selector: '[appSectionReveal], [appScrollReveal]',
  standalone: true
})
export class SectionRevealDirective implements OnInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);

  public readonly revealDelay = input<number>(0);
  public readonly revealThreshold = input<number>(0.1);
  public readonly revealDistance = input<string>('24px');
  public readonly sectionMode = input<'hero' | 'interest' | 'showcase' | string>('hero');

  private observer: IntersectionObserver | null = null;
  private transitionEndListener: (() => void) | null = null;

  public ngOnInit(): void {
    if (typeof window === 'undefined') {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const el = this.elementRef.nativeElement;

    if (prefersReducedMotion) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    el.style.opacity = '0';
    el.style.transform = `translate3d(0, ${this.revealDistance()}, 0)`;
    el.style.transition = 'opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.willChange = 'opacity, transform';

    if (this.revealDelay() > 0) {
      el.style.transitionDelay = `${this.revealDelay()}ms`;
    }

    this.setupScrollObserver();
  }

  public ngOnDestroy(): void {
    this.cleanup();
  }

  private setupScrollObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      const el = this.elementRef.nativeElement;
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.transition = '';
      el.style.willChange = 'auto';
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      const el = this.elementRef.nativeElement;
      const options: IntersectionObserverInit = {
        root: null,
        rootMargin: '0px 0px -5% 0px',
        threshold: this.revealThreshold()
      };

      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.style.opacity = '1';
            el.style.transform = 'translate3d(0, 0, 0)';

            this.transitionEndListener = (): void => {
              // Transform sisa menjadikan elemen containing block bagi
              // keturunan fixed (modal), jadi wajib dibersihkan total.
              el.style.transform = 'none';
              el.style.transition = '';
              el.style.transitionDelay = '';
              el.style.willChange = 'auto';
              if (this.transitionEndListener) {
                el.removeEventListener('transitionend', this.transitionEndListener);
                this.transitionEndListener = null;
              }
            };
            el.addEventListener('transitionend', this.transitionEndListener, { once: true });

            this.observer?.unobserve(entry.target);
          }
        });
      }, options);

      this.observer.observe(el);
    });
  }

  private cleanup(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }

    if (this.transitionEndListener) {
      this.elementRef.nativeElement.removeEventListener('transitionend', this.transitionEndListener);
      this.transitionEndListener = null;
    }
  }
}

export { SectionRevealDirective as ScrollRevealDirective };
