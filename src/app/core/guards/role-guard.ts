import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AuditService } from '../services/audit.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const auditService = inject(AuditService);
  
  const rolesRequis = route.data['rolesRequis'] as string[];
  const roleActuel = authService.getRole();

  if (rolesRequis && rolesRequis.includes(roleActuel)) {
    return true;
  }

  auditService.log(`ACCES_REFUSE : Role requis ${rolesRequis.join(',')}, actuel: ${roleActuel}`, undefined, state.url);
  router.navigate(['/acces-refuse']);
  return false;
};
