import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { fakeBackendInterceptor } from './services/fake-backend.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    // Retirer fakeBackendInterceptor pour utiliser une vraie API Symfony
    provideHttpClient(withFetch(), withInterceptors([fakeBackendInterceptor])),
  ],
};
