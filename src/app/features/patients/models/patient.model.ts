/**
 * Types pour le Sexe, conformes à la spécification FHIR
 */
export type Sexe = 'M' | 'F' | 'I' | 'U';

/**
 * Types pour les groupes sanguins (ABO/Rh)
 */
export type GroupeSanguin = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

/**
 * Statut administratif ou de prise en charge du patient
 */
export type StatutPatient = 'actif' | 'inactif' | 'decede' | 'transfere';

/**
 * Niveau de tri (CCMU) pour l'urgence
 */
export type NiveauUrgence = 'vert' | 'jaune' | 'orange' | 'rouge';

/**
 * Sévérité d'une allergie
 */
export type SeveriteAllergie = 'legere' | 'moderee' | 'severe';

/**
 * Adresse de contact du patient
 */
export interface Adresse {
  ligne1: string;
  ligne2?: string;
  codePostal: string;
  ville: string;
  pays: string;
}

/**
 * Informations sur une allergie connue
 */
export interface Allergie {
  substance: string;
  reaction: string;
  severite: SeveriteAllergie;
  dateDeclaration: Date;
}

/**
 * Mesures des constantes vitales à un instant T
 * 
 * Unités de mesure:
 * - tensionSystolique: mmHg
 * - tensionDiastolique: mmHg
 * - frequenceCardiaque: bpm
 * - temperature: °C (celsius)
 * - saturationO2: % (pourcentage)
 * - poids: kg
 * - taille: cm
 */
export interface ConstantesVitales {
  tensionSystolique: number;
  tensionDiastolique: number;
  frequenceCardiaque: number;
  temperature: number;
  saturationO2: number;
  poids: number;
  taille: number;
  dateMesure: Date;
}

/**
 * Dossier complet d'un patient conforme aux standards SGP et mappable FHIR R4
 */
export interface Patient {
  id: string; // Type UUID
  ins: string; // Identifiant National de Santé
  nom: string;
  prenom: string;
  dateNaissance: Date;
  sexe: Sexe;
  groupeSanguin?: GroupeSanguin;
  adresse: Adresse;
  telephone: string;
  email?: string;
  medecinTraitantId: string;
  statut: StatutPatient;
  niveauUrgence?: NiveauUrgence;
  allergies: Allergie[];
  antecedents: string[];
  traitementEnCours: string[];
  dernieresConstantes?: ConstantesVitales;
  dateCreation: Date;
  dateDerniereModification: Date;
}
