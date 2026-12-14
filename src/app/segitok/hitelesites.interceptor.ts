import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { HitelesitesService } from '../szolgaltatasok/hitelesites.service';

export const hitelesitesInterceptor: HttpInterceptorFn = (keres, kovetkezo) => {
  const hitelesites = inject(HitelesitesService);
  const token = hitelesites.token();
  if (!token || keres.url.endsWith('/auth/login')) return kovetkezo(keres);
  return kovetkezo(keres.clone({
    setHeaders: { Authorization: `bearer ${token}` }
  }));
};
