import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { describe, beforeEach, afterEach, it, expect } from 'vitest';
import { HobbyCatalogService } from './hobby-catalog.service';
import { HobbyTrack } from '@core/models/hobby-track.model';

describe('HobbyCatalogService', () => {
  let service: HobbyCatalogService;
  let httpTestingController: HttpTestingController;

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

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), HobbyCatalogService]
    });

    service = TestBed.inject(HobbyCatalogService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch hobby tracks from assets/json/hobbies.json via GET request', () => {
    let result: HobbyTrack[] | undefined;

    service.getHobbyTracks().subscribe((data) => {
      result = data;
    });

    const req = httpTestingController.expectOne('assets/json/hobbies.json');
    expect(req.request.method).toBe('GET');

    req.flush(mockHobbyTracks);

    expect(result).toEqual(mockHobbyTracks);
    expect(result?.[0].id).toBe('web-dev');
  });
});
