import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AttekintesAdatok, Szallashely, SzallashelyAdatok, SzallashelyListaElem } from '../modellek';
import { API_CIM } from './hitelesites.service';

@Injectable({ providedIn: 'root' })
export class SzallashelyService {
  constructor(private http: HttpClient) {}

  listaz(nev = '', kategoria = ''): Observable<SzallashelyListaElem[]> {
    let parameterek = new HttpParams();
    if (nev.trim()) parameterek = parameterek.set('name', nev.trim());
    if (kategoria) parameterek = parameterek.set('category', kategoria);
    return this.http.get<SzallashelyListaElem[]>(`${API_CIM}/properties`, { params: parameterek });
  }

  reszletek(id: string): Observable<Szallashely> {
    return this.http.get<Szallashely>(`${API_CIM}/properties/${id}`);
  }

  letrehoz(adatok: SzallashelyAdatok): Observable<Szallashely> {
    return this.http.post<Szallashely>(`${API_CIM}/properties`, adatok);
  }

  modosit(id: string, adatok: SzallashelyAdatok): Observable<Szallashely> {
    return this.http.put<Szallashely>(`${API_CIM}/properties/${id}`, adatok);
  }

  torol(id: string): Observable<void> {
    return this.http.delete<void>(`${API_CIM}/properties/${id}`);
  }

  attekintes(id: string): Observable<AttekintesAdatok> {
    return this.http.get<AttekintesAdatok>(`${API_CIM}/properties/${id}/overview`);
  }
}
