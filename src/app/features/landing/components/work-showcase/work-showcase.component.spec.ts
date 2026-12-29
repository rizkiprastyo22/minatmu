import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { WorkShowcaseComponent } from './work-showcase.component';
import { HobbyTrack } from '@core/models/hobby-track.model';
import { ValidatedWork } from '@core/models/validated-work.model';

describe('WorkShowcaseComponent', () => {
  let fixture: ComponentFixture<WorkShowcaseComponent>;
  let component: WorkShowcaseComponent;

  const mockHobbyTracks: HobbyTrack[] = [
    {
      id: 'web-dev',
      titleKey: 'hobbies.webDev.title',
      category: 'tech',
      difficultyLevel: 'BEGINNER_FRIENDLY',
      iconName: 'ic-code',
      marketCostEstimate: 3500000,
      marketCostFormatted: 'Rp 3.500.000+',
      marketCostDescriptionKey: 'hobbies.webDev.marketDesc',
      zeroCostAlternative: { tools: [], guideSummaryKey: 'hobbies.webDev.zeroSummary', freeResources: [] },
      quickSteps: []
    }
  ];

  const mockValidatedWorks: ValidatedWork[] = [
    {
      id: 'work-001',
      hobbyId: 'web-dev',
      hobbyTitleKey: 'hobbies.webDev.title',
      authorName: 'Dimas Pratama',
      photoUrl: 'assets/images/showcase-web-dev.svg',
      storyProcessKey: 'works.work001.story',
      externalLink: 'https://github.com/dimas/landing-mini',
      founderValidationCommentKey: 'works.work001.founderComment',
      publishedAt: '2026-11-05',
      priceFormatted: 'Rp 10.000'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkShowcaseComponent],
      providers: [provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(WorkShowcaseComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('validatedWorks', mockValidatedWorks);
    fixture.componentRef.setInput('hobbyTracks', mockHobbyTracks);
    fixture.detectChanges();
  });

  it('should create the work showcase component', () => {
    expect(component).toBeTruthy();
  });

  it('should render one showcase card per validated work with photo, story and founder comment', () => {
    const element = fixture.nativeElement as HTMLElement;
    const cards = element.querySelectorAll('article');
    expect(cards.length).toBe(1);
    expect(cards[0].querySelector('img')).toBeTruthy();
    expect(cards[0].textContent).toContain('works.work001.story');
    expect(cards[0].textContent).toContain('works.work001.founderComment');
    expect(cards[0].textContent).toContain('WorkShowcaseFounderBadgeLabel');
  });

  it('should NEVER render any public/open comment input or textarea for visitors', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('textarea')).toBeNull();
    expect(element.querySelector('input[type="text"]')).toBeNull();
  });

  it('should render the external link with secure target and rel attributes', () => {
    const link = fixture.nativeElement.querySelector('a[href="https://github.com/dimas/landing-mini"]') as HTMLAnchorElement;
    expect(link).toBeTruthy();
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('should open the posting modal when the post button is clicked', () => {
    expect(fixture.nativeElement.querySelector('app-work-posting-modal')).toBeNull();

    const postButton = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    postButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-work-posting-modal')).toBeTruthy();
  });

  it('should prepend a newly published simulated work to the showcase list', () => {
    component.onWorkPublished({
      id: 'work-simulated-1',
      hobbyId: 'web-dev',
      hobbyTitleKey: 'hobbies.webDev.title',
      authorName: 'Baru',
      photoUrl: 'assets/images/mock.svg',
      storyProcessKey: 'Cerita baru.',
      founderValidationCommentKey: 'WorkPostingModalSimulatedFounderComment',
      publishedAt: '2026-11-08',
      priceFormatted: 'Rp 10.000'
    });
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('article');
    expect(cards.length).toBe(2);
  });
});
