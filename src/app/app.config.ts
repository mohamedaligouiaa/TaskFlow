import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
  routes,
  withComponentInputBinding(),                              // Partie 2.2
  withRouterConfig({ paramsInheritanceStrategy: 'always' }), // Partie 3.5
),provideClientHydration(),
    provideHttpClient(withFetch()),
  ]

};
