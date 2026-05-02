import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    // ── Phase 9 ─────────────────────────────────────────────────────────────
    // Enregistre HttpClient globalement + l'intercepteur fonctionnel JWT.
    // withInterceptors() est l'API recommandée depuis Angular 17+
    // (remplace l'ancienne HTTP_INTERCEPTORS multi-providers de NgModule).
    provideHttpClient(
      withInterceptors([authInterceptor])
    )
  ]
};
