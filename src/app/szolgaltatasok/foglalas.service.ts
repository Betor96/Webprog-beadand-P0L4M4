import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Foglalas } from '../modellek';
import { API_CIM } from './hitelesites.service';

@Injectable({ providedIn: 'root' })
export class FoglalasService {
  constructor(private http: HttpClient) {}

  listaz(): Observable<Foglalas[]> {
    return this.http.get<Foglalas[]>(`${API_CIM}/bookings`);
  }

  visszaigazol(id: string): Observable<void> {
    return this.http.post<void>(`${API_CIM}/bookings/${id}/confirm`, {});
  }

  lemond(id: string): Observable<void> {
    return this.http.post<void>(`${API_CIM}/bookings/${id}/cancel`, {});
  }
}
