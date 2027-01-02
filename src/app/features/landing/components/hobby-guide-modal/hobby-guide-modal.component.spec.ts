import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, afterEach, it, expect, vi } from 'vitest';
import { HobbyGuideModalComponent } from './hobby-guide-modal.component';
import { HobbyTrack } from '@core/models/hobby-track.model';

describe('HobbyGuideModalComponent', () => {
  let fixture: ComponentFixture<HobbyGuideModalComponent>;
  let component: HobbyGuideModalComponent;

  const mockHobby: HobbyTrack = {
    id: 'micro_saas',
    titleKey: 'Micro-SaaS Developer',
    name: 'Micro-SaaS Developer',
    category: 'ai-data',
    categoryLabel: 'AI & Data',
    difficultyLevel: 'BEGINNER_FRIENDLY',
    badge: 'Ramah Pemula',
    iconName: 'window',
    descriptionHtml: 'Bikin <b>aplikasi sederhana</b> pakai AI.',
    reasonHtml: '<b>Lovable</b> yang menulis kodenya.',
    detailHtml: 'Latihannya <b>kalkulator harga jual</b>.',
    firstWorkHtml: '<b>Aplikasi sederhana buatanmu</b>, sudah publish.',
    needsHtml: ['<b>HP</b>', '<b>Akun Lovable</b>'],
    showcaseMomentHtml:
      'Screenshot <b>aplikasi buatanmu</b>. <b>Berikutnya websitemu belajar menulis</b> jadi kamu dapat caption <b>tanpa nulis dari nol</b>.',
    marketCostEstimate: 0,
    marketCostFormatted: 'Rp0',
    marketCostDescriptionKey: 'Bikin aplikasi sederhana pakai AI.',
    zeroCostAlternative: {
      tools: ['HP', 'Akun Lovable'],
      guideSummaryKey: 'Lovable yang menulis kodenya.',
      freeResources: []
    },
    quickSteps: [],
    guideSteps: [
      { title: 'Kenali contohnya', minutes: 3, linesHtml: ['Contoh kita <b>kalkulator</b>.'] },
      { title: 'Buka Lovable', minutes: 3, linesHtml: ['Buka <b>Lovable</b>.'] },
      {
        title: 'Copy paste prompt ini',
        minutes: 5,
        linesHtml: ['<b>Copy</b> prompt di bawah.'],
        prompt: 'Buatkan kalkulator harga jual.',
        noteHtml: '<b>Boleh diubah:</b> warna.'
      },
      { title: 'Cek hitungannya', minutes: 5, linesHtml: ['Harga jual harus <b>Rp12.000</b>.'] },
      {
        title: 'Publish',
        minutes: 4,
        linesHtml: ['Tekan <b>Publish</b>.'],
        refs: [{ title: 'Dokumentasi Lovable', url: 'https://docs.lovable.dev', what: 'baca bagian publish' }]
      },
      { title: 'Bikin versimu sendiri', minutes: 10, linesHtml: ['Pilih <b>satu alat hitung</b>.'] }
    ]
  };

  function buttonByText(text: string): HTMLButtonElement {
    const buttons: HTMLButtonElement[] = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('button'));
    const found = buttons.find((button) => button.textContent?.includes(text));
    if (!found) {
      throw new Error(`Button not found: ${text}`);
    }
    return found;
  }

  function openGuide(): void {
    buttonByText('HobbyGuideModalStartButtonLabel').click();
    fixture.detectChanges();
  }

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [HobbyGuideModalComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(HobbyGuideModalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('hobby', mockHobby);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('should create the hobby guide modal component', () => {
    expect(component).toBeTruthy();
  });

  it('should render title, Ramah Pemula badge, first work and needs before the guide opens', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('#hobby-guide-modal-title')?.textContent).toContain('Micro-SaaS Developer');
    expect(element.textContent).toContain('Ramah Pemula');
    expect(element.textContent).toContain('HobbyGuideModalFirstWorkHeader');
    expect(element.textContent).toContain('Aplikasi sederhana buatanmu');
    expect(element.textContent).toContain('HobbyGuideModalNeedsHeader');
    expect(element.textContent).toContain('Akun Lovable');
    expect(element.querySelectorAll('ol li').length).toBe(0);
  });

  it('should match prototype state: reading starts at first unfinished step, continue label, keyboard step', () => {
    localStorage.setItem('minatmu-progress-micro_saas', '2');
    const fixture2 = TestBed.createComponent(HobbyGuideModalComponent);
    fixture2.componentRef.setInput('hobby', mockHobby);
    fixture2.detectChanges();
    const el2 = fixture2.nativeElement as HTMLElement;
    expect(el2.textContent).toContain('HobbyGuideModalContinueButtonLabel');
    const start = Array.from(el2.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('HobbyGuideModalContinueButtonLabel')
    ) as HTMLButtonElement;
    start.click();
    fixture2.detectChanges();
    const steps = el2.querySelectorAll('ol > li');
    expect(steps[2].getAttribute('aria-current')).toBe('step');
    expect(steps[2].textContent).toContain('Sedang dibaca');
    expect(steps[0].getAttribute('tabindex')).toBe('0');
    expect(steps[0].getAttribute('role')).toBe('button');
    steps[4].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture2.detectChanges();
    expect(el2.querySelectorAll('ol > li')[4].getAttribute('aria-current')).toBe('step');
    fixture2.destroy();
  });

  it('should show 6 steps totalling 30 minutes and the showcase moment after starting', () => {
    openGuide();
    const element = fixture.nativeElement as HTMLElement;
    const steps = element.querySelectorAll('ol > li');
    expect(steps.length).toBe(6);
    expect(element.textContent).toContain('Kenali contohnya');
    expect(element.textContent).toContain('Bikin versimu sendiri');
    expect(element.textContent).toContain('HobbyGuideModalShowcaseMomentLabel');
    const pamerBox = Array.from(element.querySelectorAll('div')).find((div) =>
      div.textContent?.includes('HobbyGuideModalShowcaseMomentLabel')
    );
    expect(pamerBox?.querySelectorAll('b').length).toBeGreaterThanOrEqual(3);
  });

  it('should keep the progress box outside the scroll area with a progress bar, like the prototype', () => {
    openGuide();
    const element = fixture.nativeElement as HTMLElement;
    const scrollArea = element.querySelector('.modal-scroll');
    const progressBar = element.querySelector('[role="progressbar"]');
    expect(progressBar).toBeTruthy();
    expect(scrollArea?.contains(progressBar)).toBe(false);
    expect(progressBar?.getAttribute('aria-valuemax')).toBe('6');
    expect(progressBar?.getAttribute('aria-valuenow')).toBe('0');
  });

  it('should match the prototype step card: badge icon, section icons, 44px rail number, duration chip, Sedang dibaca, right-aligned foot', () => {
    openGuide();
    const element = fixture.nativeElement as HTMLElement;
    // badge berikon + 3 judul section berikon
    expect(element.querySelectorAll('h3 svg').length).toBe(3);
    expect(element.textContent).toContain('Sedang dibaca');
    expect(element.textContent).toContain('±3 mnt');
    expect(element.textContent).toContain('Butuh contoh?');
    const firstStep = element.querySelector('ol > li') as HTMLElement;
    expect(firstStep.className).toContain('border-2');
    expect(firstStep.querySelector('.h-11.w-11')).toBeTruthy();
    const foot = Array.from(firstStep.querySelectorAll('span')).find((span) =>
      span.className.includes('justify-end')
    );
    expect(foot).toBeTruthy();
  });

  it('should fill the done step circle indigo with a visible check, never white on white', () => {
    openGuide();
    const markButtons = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('button')
    ).filter((button) => button.textContent?.includes('HobbyGuideModalStepMarkDoneButtonLabel'));
    markButtons[0].click();
    fixture.detectChanges();
    const circle = (fixture.nativeElement as HTMLElement).querySelector('ol > li .h-11.w-11') as HTMLElement;
    expect(circle.textContent?.trim()).toBe('✓');
    // bg-white dasar + bg-indigo-600 kondisional: bg-white menang di urutan
    // CSS Tailwind, centang putih jadi tak terlihat. Keduanya tak boleh bareng.
    expect(circle.className).toContain('bg-indigo-600');
    expect(circle.className).not.toContain('bg-white');
    expect(circle.className).toContain('text-white');
  });

  it('should NOT render a posting button or phrase pointing to it', () => {
    openGuide();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).not.toContain('Posting Hasil Karyamu');
    const buttons = Array.from(element.querySelectorAll('button'));
    expect(buttons.some((button) => button.textContent?.includes('Posting'))).toBe(false);
  });

  it('should mark steps done in cascade and undo from the cancelled step, saved to localStorage', () => {
    openGuide();
    const markButtons = () =>
      Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('button')).filter((button) =>
        button.textContent?.includes('HobbyGuideModalStepMarkDoneButtonLabel')
      ) as HTMLButtonElement[];

    markButtons()[2].click();
    fixture.detectChanges();
    expect(localStorage.getItem('minatmu-progress-micro_saas')).toBe('3');
    let doneLabels = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLSpanElement>('span')).filter((span) =>
      span.textContent?.trim() === '✓ HobbyGuideModalStepDoneLabel'
    );
    expect(doneLabels.length).toBe(3);

    const undoButtons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('button')).filter((button) =>
      button.textContent?.includes('HobbyGuideModalStepUndoButtonLabel')
    ) as HTMLButtonElement[];
    undoButtons[1].click();
    fixture.detectChanges();
    expect(localStorage.getItem('minatmu-progress-micro_saas')).toBe('1');
    doneLabels = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLSpanElement>('span')).filter((span) =>
      span.textContent?.trim() === '✓ HobbyGuideModalStepDoneLabel'
    );
    expect(doneLabels.length).toBe(1);
  });

  it('should copy the prompt with the clipboard API', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    openGuide();

    buttonByText('HobbyGuideModalCopyPromptButtonLabel').click();
    await Promise.resolve();
    await Promise.resolve();
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith('Buatkan kalkulator harga jual.');
    expect(fixture.nativeElement.textContent).toContain('HobbyGuideModalPromptCopiedButtonLabel');
  });

  it('should fall back to execCommand when the clipboard API fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const execCommand = vi.fn().mockReturnValue(true);
    document.execCommand = execCommand;
    openGuide();

    buttonByText('HobbyGuideModalCopyPromptButtonLabel').click();
    await Promise.resolve();
    await Promise.resolve();
    fixture.detectChanges();

    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(fixture.nativeElement.textContent).toContain('HobbyGuideModalPromptCopiedButtonLabel');
  });

  it('should emit closeModal when header close button is clicked', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    const closeBtn = fixture.nativeElement.querySelector(
      'button[aria-label="HobbyGuideModalCloseButtonAriaLabel"]'
    ) as HTMLButtonElement;
    closeBtn.click();
    expect(closed).toBe(true);
  });

  it('should close when clicking on the backdrop area', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    const backdrop = fixture.nativeElement.querySelector('.fixed.inset-0') as HTMLElement;
    backdrop.click();
    expect(closed).toBe(true);
  });

  it('should close when Escape key is pressed', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(closed).toBe(true);
  });

  it('should match prototype parity fixes: inset dividers, pale track, full-width copy, momen space, next step slate-500', () => {
    openGuide();
    const element = fixture.nativeElement as HTMLElement;
    const html = element.innerHTML;
    expect(html).toContain('border-b border-slate-200 pb-3 mb-3 shrink-0 mr-5');
    expect(html).toContain('bg-slate-100');
    expect(html).not.toContain('rounded-full bg-slate-200');
    expect(html).not.toContain('text-slate-400');
    const copy = buttonByText('HobbyGuideModalCopyPromptButtonLabel');
    expect(copy.className).toContain('w-full');
    expect(copy.className).not.toContain('self-start');
    expect(element.textContent).toContain('HobbyGuideModalShowcaseMomentLabel ');
  });

  it('should NOT close when clicking inside the dialog panel', () => {
    let closed = false;
    component.closeModal.subscribe(() => {
      closed = true;
    });

    const dialog = fixture.nativeElement.querySelector('[role="dialog"]') as HTMLElement;
    dialog.click();
    expect(closed).toBe(false);
  });
});
