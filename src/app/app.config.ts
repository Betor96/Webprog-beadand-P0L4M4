import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { utak } from './app.routes';
import { hitelesitesInterceptor } from './segitok/hitelesites.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(utak),
    provideHttpClient(withInterceptors([hitelesitesInterceptor]))
  ]
};
