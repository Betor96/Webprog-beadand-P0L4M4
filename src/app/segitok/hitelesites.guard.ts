import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { HitelesitesService } from '../szolgaltatasok/hitelesites.service';

export const hitelesitesOr: CanActivateFn = () => {
  const hitelesites = inject(HitelesitesService);
  const router = inject(Router);
  return hitelesites.bejelentkezve() ? true : router.createUrlTree(['/bejelentkezes']);
};
