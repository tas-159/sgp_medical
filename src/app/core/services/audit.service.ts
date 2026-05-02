import { Injectable } from '@angular/core';

export type AuditAction = 
  | 'VIEW_SENSITIVE' 
  | 'VIEW_DENIED_SENSITIVE' 
  | 'CONSULTATION_DOSSIER' 
  | 'MODIFICATION_DOSSIER' 
  | 'CONNEXION' 
  | 'DECONNEXION' 
  | 'ACCES_REFUSE_ROLE_GUARD' 
  | 'CREATION_PATIENT';

@Injectable({ providedIn: 'root' })
export class AuditService {
  
  /**
   * Enregistre une action sensible dans le système (Phase 6).
   * @param action Le type de l'action effectuée.
   * @param idObjet Identifiant (optionnel) du patient ou de l'entité concernée.
   * @param details Détails ou URL supplémentaires (optionnel).
   */
  log(action: AuditAction | string, idObjet?: string, details?: string): void {
    const timestamp = new Date().toISOString();
    
    // Dans un vrai projet, ceci ferait un POST HTTP vers le backend d'audit.
    console.table([{
      timestamp,
      action,
      targetId: idObjet || 'N/A',
      details: details || 'N/A'
    }]);

    if (action.includes('REFUSE') || action.includes('DENIED')) {
      console.error(`🚨 [ALERTE SECURITE] Tentative d'accès refusée détectée : ${action}`);
    } else {
      console.info(`✅ [AUDIT LOG] ${action} enregistré avec succès.`);
    }
  }
}
