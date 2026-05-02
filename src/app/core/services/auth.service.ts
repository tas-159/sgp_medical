import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private authenticated = true;
  private roleCourant: string = 'medecin'; // Modifiable pour tests

  // Simule un token JWT (en prod, proviendrait d'un serveur OIDC/OAuth2)
  private mockToken: string | null = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock';
  private mockUserId: string = 'USR-001';

  public isAuthenticated(): boolean {
    return this.authenticated;
  }

  public getRole(): string {
    return this.roleCourant;
  }

  public peutVoirDonneesSensibles(): boolean {
    return this.roleCourant === 'medecin' || this.roleCourant === 'admin';
  }

  /** Retourne le token JWT si l'utilisateur est connecté */
  public getToken(): string | null {
    return this.authenticated ? this.mockToken : null;
  }

  /** Retourne l'identifiant de l'utilisateur courant */
  public getUserId(): string {
    return this.mockUserId;
  }

  /** Déconnecte l'utilisateur (invalide la session en cours) */
  public deconnecter(): void {
    this.authenticated = false;
    this.mockToken = null;
  }

  public toggleAuth(): void {
    this.authenticated = !this.authenticated;
    this.mockToken = this.authenticated
      ? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock'
      : null;
  }

  public setRole(role: string): void {
    this.roleCourant = role;
  }
}
