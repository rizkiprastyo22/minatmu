import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { describe, beforeEach, afterEach, it, expect } from 'vitest';
import { ValidatedWorkService } from './validated-work.service';
import { ValidatedWork } from '@core/models/validated-work.model';

describe('ValidatedWorkService', () => {
  let service: ValidatedWorkService;
  let httpTestingController: HttpTestingController;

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

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), ValidatedWorkService]
    });

    service = TestBed.inject(ValidatedWorkService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch validated works from assets/json/validated-works.json via GET request', () => {
    let result: ValidatedWork[] | undefined;

    service.getValidatedWorks().subscribe((data) => {
      result = data;
    });

    const req = httpTestingController.expectOne('assets/json/validated-works.json');
    expect(req.request.method).toBe('GET');

    req.flush(mockValidatedWorks);

    expect(result).toEqual(mockValidatedWorks);
    expect(result?.[0].id).toBe('work-001');
  });
});
