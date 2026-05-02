/**
 * PatientApiService — Phase 9
 * Consomme l'API FHIR R4 nationale (sante.gouv.fr).
 * Toutes les méthodes retournent des Observables et utilisent
 * le mapping FHIR ↔ modèle interne SGP Medical.
 */
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, retry, catchError } from 'rxjs/operators';
import { Patient, ConstantesVitales } from '../models/patient.model';

// ─── Types FHIR bruts ──────────────────────────────────────────────────────

interface FhirBundle {
  entry?: Array<{ resource: any }>;
}

interface FhirPatient {
  id: string;
  identifier?: Array<{ system: string; value: string }>;
  name?: Array<{ family: string; given: string[] }>;
  birthDate?: string;
  gender?: string;
  address?: Array<{
    line?: string[];
    postalCode?: string;
    city?: string;
    country?: string;
  }>;
  telecom?: Array<{ system: string; value: string }>;
}

interface FhirObservation {
  id: string;
  effectiveDateTime?: string;
  component?: Array<{
    code: { coding: Array<{ code: string }> };
    valueQuantity?: { value: number };
  }>;
  valueQuantity?: { value: number };
}

// ─── URL de base FHIR ──────────────────────────────────────────────────────

const FHIR_BASE = 'https://api.fhir.sante.gouv.fr/r4';
const FHIR_HEADERS = new HttpHeaders({ 'Accept': 'application/fhir+json' });
const FHIR_POST_HEADERS = new HttpHeaders({ 'Content-Type': 'application/fhir+json' });

// ─── Codes LOINC pour constantes vitales ──────────────────────────────────

const LOINC = {
  SYSTOLIQUE:        '8480-6',
  DIASTOLIQUE:       '8462-4',
  FREQ_CARDIAQUE:    '8867-4',
  TEMPERATURE:       '8310-5',
  SpO2:              '2708-6',
  POIDS:             '29463-7',
  TAILLE:            '8302-2'
};

@Injectable({ providedIn: 'root' })
export class PatientApiService {
  private http = inject(HttpClient);

  // ────────────────────────────────────────────────────────────────────
  // 1 — Rechercher des patients
  // ────────────────────────────────────────────────────────────────────

  rechercherPatients(params: {
    nom?: string;
    prenom?: string;
    dateNaissance?: string;
    _count?: number;
  }): Observable<Patient[]> {
    let httpParams = new HttpParams();
    if (params.nom)           httpParams = httpParams.set('family', params.nom);
    if (params.prenom)        httpParams = httpParams.set('given', params.prenom);
    if (params.dateNaissance) httpParams = httpParams.set('birthdate', params.dateNaissance);
    httpParams = httpParams.set('_count', String(params._count ?? 20));

    return this.http
      .get<FhirBundle>(`${FHIR_BASE}/Patient`, {
        params: httpParams,
        headers: FHIR_HEADERS
      })
      .pipe(
        map(bundle => (bundle.entry ?? []).map(e => this.fhirVersPatient(e.resource))),
        retry(2),
        catchError(err => this.gererErreur(err))
      );
  }

  // ────────────────────────────────────────────────────────────────────
  // 2 — Récupérer le dossier complet d'un patient
  // ────────────────────────────────────────────────────────────────────

  getDossierPatient(id: string): Observable<Patient> {
    return this.http
      .get<FhirPatient>(`${FHIR_BASE}/Patient/${id}`, { headers: FHIR_HEADERS })
      .pipe(
        map(fhir => this.fhirVersPatient(fhir)),
        retry(1),
        catchError(err => this.gererErreur(err))
      );
  }

  // ────────────────────────────────────────────────────────────────────
  // 3 — Récupérer les constantes vitales (Observations FHIR)
  // ────────────────────────────────────────────────────────────────────

  getConstantesVitales(patientId: string): Observable<ConstantesVitales[]> {
    const params = new HttpParams()
      .set('patient', patientId)
      .set('category', 'vital-signs')
      .set('_sort', '-date')
      .set('_count', '10');

    return this.http
      .get<FhirBundle>(`${FHIR_BASE}/Observation`, { params, headers: FHIR_HEADERS })
      .pipe(
        map(bundle =>
          (bundle.entry ?? []).map(e => this.fhirVersConstantes(e.resource))
        ),
        catchError(err => this.gererErreur(err))
      );
  }

  // ────────────────────────────────────────────────────────────────────
  // 4 — Créer un nouveau patient
  // ────────────────────────────────────────────────────────────────────

  creerPatient(patient: Patient): Observable<Patient> {
    const fhirBody = this.patientVersFhir(patient);

    return this.http
      .post<FhirPatient>(`${FHIR_BASE}/Patient`, fhirBody, {
        headers: FHIR_POST_HEADERS
      })
      .pipe(
        map(fhir => this.fhirVersPatient(fhir)),
        catchError(err => this.gererErreur(err))
      );
  }

  // ════════════════════════════════════════════════════════════════════
  // Méthodes privées de mapping FHIR ↔ modèle SGP
  // ════════════════════════════════════════════════════════════════════

  private fhirVersPatient(fhir: any): Patient {
    const insIdentifier = (fhir.identifier ?? []).find(
      (i: any) => i.system?.includes('urn:oid:1.2.250')
    );

    const telephone = (fhir.telecom ?? []).find((t: any) => t.system === 'phone')?.value ?? '';
    const email     = (fhir.telecom ?? []).find((t: any) => t.system === 'email')?.value;

    const adresseFhir = fhir.address?.[0];

    return {
      id:                       fhir.id ?? '',
      ins:                      insIdentifier?.value ?? '',
      nom:                      fhir.name?.[0]?.family ?? '',
      prenom:                   fhir.name?.[0]?.given?.[0] ?? '',
      dateNaissance:            fhir.birthDate ? new Date(fhir.birthDate) : new Date(),
      sexe:                     fhir.gender === 'male' ? 'M' : 'F',
      adresse: {
        ligne1:     adresseFhir?.line?.[0] ?? '',
        ligne2:     adresseFhir?.line?.[1],
        codePostal: adresseFhir?.postalCode ?? '',
        ville:      adresseFhir?.city ?? '',
        pays:       adresseFhir?.country ?? 'France'
      },
      telephone,
      email,
      statut:               'actif',
      niveauUrgence:        'vert',
      allergies:            [],
      antecedents:          [],
      traitementEnCours:    [],
      medecinTraitantId:    '',
      dateCreation:         new Date(),
      dateDerniereModification: new Date()
    };
  }

  private patientVersFhir(patient: Patient): any {
    return {
      resourceType: 'Patient',
      identifier: [{
        system: 'urn:oid:1.2.250.1.213.1.4.8',
        value: patient.ins
      }],
      name: [{
        family: patient.nom,
        given: [patient.prenom]
      }],
      birthDate: patient.dateNaissance
        ? new Date(patient.dateNaissance).toISOString().split('T')[0]
        : undefined,
      gender: patient.sexe === 'M' ? 'male' : 'female',
      address: [{
        line:       [patient.adresse?.ligne1, patient.adresse?.ligne2].filter(Boolean),
        postalCode: patient.adresse?.codePostal,
        city:       patient.adresse?.ville,
        country:    patient.adresse?.pays ?? 'France'
      }],
      telecom: [
        { system: 'phone', value: patient.telephone },
        ...(patient.email ? [{ system: 'email', value: patient.email }] : [])
      ]
    };
  }

  private fhirVersConstantes(obs: FhirObservation): ConstantesVitales {
    const getVal = (loincCode: string): number => {
      const comp = (obs.component ?? []).find(c =>
        c.code?.coding?.some(cd => cd.code === loincCode)
      );
      return comp?.valueQuantity?.value ?? obs.valueQuantity?.value ?? 0;
    };

    return {
      tensionSystolique:  getVal(LOINC.SYSTOLIQUE),
      tensionDiastolique: getVal(LOINC.DIASTOLIQUE),
      frequenceCardiaque: getVal(LOINC.FREQ_CARDIAQUE),
      temperature:        getVal(LOINC.TEMPERATURE),
      saturationO2:       getVal(LOINC.SpO2),
      poids:              getVal(LOINC.POIDS),
      taille:             getVal(LOINC.TAILLE),
      dateMesure:         obs.effectiveDateTime ? new Date(obs.effectiveDateTime) : new Date()
    };
  }

  private gererErreur(error: any): Observable<never> {
    let message: string;

    switch (error.status) {
      case 0:   message = 'Connexion impossible — vérifiez votre réseau ou le serveur FHIR.'; break;
      case 401: message = 'Session expirée — veuillez vous reconnecter.'; break;
      case 403: message = 'Accès refusé — droits insuffisants pour cette ressource FHIR.'; break;
      case 404: message = 'Ressource FHIR introuvable (Patient/Observation).'; break;
      case 422: message = 'Données FHIR invalides — vérifiez le format de la ressource.'; break;
      default:  message = `Erreur serveur FHIR (${error.status ?? 'inconnu'}).`;
    }

    console.error(`[PatientApiService] ${message}`, error);
    return throwError(() => new Error(message));
  }
}
