import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ValidatedWork } from '@core/models/validated-work.model';

@Injectable({
  providedIn: 'root'
})
export class ValidatedWorkService {
  private readonly http = inject(HttpClient);

  getValidatedWorks(): Observable<ValidatedWork[]> {
    return this.http.get<ValidatedWork[]>('assets/json/validated-works.json');
  }
}
