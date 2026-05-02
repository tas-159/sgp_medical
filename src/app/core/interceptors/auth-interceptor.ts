/**
 * AuthInterceptor — Phase 9
 * Intercepteur fonctionnel HttpInterceptorFn (Angular 17+).
 *
 * Responsabilités :
 *  1. Injecte le token JWT dans chaque requête sortante (sauf /api/audit).
 *  2. Gère les erreurs HTTP 401 (session expirée) et 403 (accès refusé).
 *  3. Journalise les accès refusés via AuditService.
 */
import { HttpHandlerFn, HttpInterceptorFn, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { AuditService } from '../services/audit.service';

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const authService = inject(AuthService);
  const router      = inject(Router);
  const auditService = inject(AuditService);

  // Ne pas modifier les requêtes internes d'audit (évite la boucle infinie)
  if (req.url.includes('/api/audit')) {
    return next(req);
  }

  // Injecter le token JWT s'il est disponible
  const token  = authService.getToken();
  const userId = authService.getUserId();

  const reqAvecToken = token
    ? req.clone({
        setHeaders: {
          Authorization:    `Bearer ${token}`,
          'X-Utilisateur-Id': userId
        }
      })
    : req;

  return next(reqAvecToken).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Session expirée → déconnexion + redirection
        console.warn('[AuthInterceptor] 401 — Session expirée. Redirection /connexion.');
        authService.deconnecter();
        router.navigate(['/connexion']);
      }

      if (error.status === 403) {
        // Accès refusé → Audit + redirection
        auditService.log('ACCES_REFUSE_ROLE_GUARD', userId, req.url);
        console.error('[AuthInterceptor] 403 — Accès refusé sur :', req.url);
        router.navigate(['/acces-refuse']);
      }

      return throwError(() => error);
    })
  );
};
