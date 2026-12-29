import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HobbyTrack } from '@core/models/hobby-track.model';

@Injectable({
  providedIn: 'root'
})
export class HobbyCatalogService {
  private readonly http = inject(HttpClient);

  getHobbyTracks(): Observable<HobbyTrack[]> {
    return this.http.get<HobbyTrack[]>('assets/json/hobbies.json');
  }
}
