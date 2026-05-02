import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { Patient, NiveauUrgence } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  // INTERNAL STATE - DO NOT EXPOSE DIRECTLY
  private patientsSubject = new BehaviorSubject<Patient[]>([]);
  private patientCourantSubject = new BehaviorSubject<Patient | null>(null);
  private enChargementSubject = new BehaviorSubject<boolean>(false);

  // EXPOSED DIRECT OBSERVABLES
  public readonly patients$: Observable<Patient[]> = this.patientsSubject.asObservable();
  public readonly patientCourant$: Observable<Patient | null> = this.patientCourantSubject.asObservable();
  public readonly enChargement$: Observable<boolean> = this.enChargementSubject.asObservable();

  // DERIVED OBSERVABLES
  public readonly patientsUrgents$: Observable<Patient[]> = this.patients$.pipe(
    map(patients => patients.filter(p => p.niveauUrgence === 'rouge' || p.niveauUrgence === 'orange')),
    distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr))
  );

  public readonly statistiques$: Observable<{ total: number, actifs: number, urgencesRouge: number, avecAllergies: number }> = this.patients$.pipe(
    map(patients => ({
      total: patients.length,
      actifs: patients.filter(p => p.statut === 'actif').length,
      urgencesRouge: patients.filter(p => p.niveauUrgence === 'rouge').length,
      avecAllergies: patients.filter(p => p.allergies && p.allergies.length > 0).length
    }))
  );

  constructor() {}

  /**
   * Retourne un snapshot asynchrone des patients actuels (copie)
   */
  public getPatients(): Patient[] {
    return [...this.patientsSubject.getValue()];
  }

  /**
   * Retourne un snapshot du patient par ID
   */
  public getPatientById(id: string): Patient | undefined {
    return this.patientsSubject.getValue().find(p => p.id === id);
  }

  /**
   * Définit le patient en cours de consultation
   */
  public definirPatientCourant(patient: Patient | null): void {
    this.patientCourantSubject.next(patient ? { ...patient } : null);
  }

  /**
   * Ajoute un nouveau patient de manière immuable
   */
  public ajouterPatient(patient: Omit<Patient, 'id' | 'dateCreation' | 'dateDerniereModification'>): void {
    const nouveauPatient: Patient = {
      ...patient,
      id: crypto.randomUUID(),
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    } as Patient;

    const currentPatients = this.patientsSubject.getValue();
    this.patientsSubject.next([...currentPatients, nouveauPatient]);
  }

  /**
   * Met à jour un patient complet
   */
  public mettreAJourPatient(updated: Patient): void {
    const patientModifie = {
      ...updated,
      dateDerniereModification: new Date()
    };

    const currentPatients = this.patientsSubject.getValue();
    const mapUpdated = currentPatients.map(p => p.id === updated.id ? patientModifie : p);
    
    this.patientsSubject.next(mapUpdated);

    // Mettre à jour le patient courant s'il s'agit du même
    const currentCourant = this.patientCourantSubject.getValue();
    if (currentCourant && currentCourant.id === updated.id) {
      this.patientCourantSubject.next(patientModifie);
    }
  }

  /**
   * Raccourci métier : modifier le niveau d'urgence
   */
  public modifierNiveauUrgence(id: string, niveau: NiveauUrgence): void {
    const patientIdMatch = this.getPatientById(id);
    if (patientIdMatch) {
      const updated = { ...patientIdMatch, niveauUrgence: niveau };
      this.mettreAJourPatient(updated);
    }
  }

  /**
   * Supprime un patient de l'état local
   */
  public supprimerPatient(id: string): void {
    const currentPatients = this.patientsSubject.getValue();
    const mapUpdated = currentPatients.filter(p => p.id !== id);
    this.patientsSubject.next(mapUpdated);

    const currentCourant = this.patientCourantSubject.getValue();
    if (currentCourant && currentCourant.id === id) {
      this.patientCourantSubject.next(null);
    }
  }
}
