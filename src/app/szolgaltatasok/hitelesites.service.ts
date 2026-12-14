import { computed, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { BelepesValasz } from '../modellek';

export const API_CIM = 'http://localhost:3000';

@Injectable({ providedIn: 'root' })
export class HitelesitesService {
  private tokenErtek = signal<string | null>(localStorage.getItem('stayadmin_token'));
  token = this.tokenErtek.asReadonly();
  bejelentkezve = computed(() => this.tokenErtek() !== null);

  constructor(private http: HttpClient) {}

  belepes(felhasznalonev: string, jelszo: string) {
    return this.http.post<BelepesValasz>(`${API_CIM}/auth/login`, {
      username: felhasznalonev,
      password: jelszo
    }).pipe(tap(valasz => {
      localStorage.setItem('stayadmin_token', valasz.token);
      this.tokenErtek.set(valasz.token);
    }));
  }

  kijelentkezes() {
    localStorage.removeItem('stayadmin_token');
    this.tokenErtek.set(null);
  }
}
