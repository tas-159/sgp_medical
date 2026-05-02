import { Patient } from '../models/patient.model';

export interface Utilisateur {
  id: string;
  nom: string;
  prenom: string;
  role: 'medecin' | 'infirmier' | 'admin';
  email: string;
}

export const MOCK_UTILISATEURS: Utilisateur[] = [
  { id: 'U1', nom: 'Bernard', prenom: 'Luc', role: 'medecin', email: 'luc.bernard@hopital.fr' },
  { id: 'U2', nom: 'Martin', prenom: 'Sophie', role: 'infirmier', email: 'sophie.martin@hopital.fr' },
];

export const MOCK_PATIENTS: Patient[] = [
  {
    id: '1',
    ins: '1 85 06 12 075 047 12',
    nom: 'Dupont',
    prenom: 'Jean',
    dateNaissance: new Date('1985-06-12'),
    sexe: 'M',
    groupeSanguin: 'O+',
    adresse: { ligne1: '10 rue de la Paix', codePostal: '75000', ville: 'Paris', pays: 'France' },
    telephone: '0612345678',
    medecinTraitantId: 'U1',
    statut: 'actif',
    niveauUrgence: 'rouge',
    allergies: [],
    antecedents: [],
    traitementEnCours: [],
    dernieresConstantes: {
      tensionSystolique: 110, tensionDiastolique: 70, frequenceCardiaque: 105,
      temperature: 37.5, saturationO2: 88, // SpO2 basse implique URGENCE ROUGE
      poids: 75, taille: 180, dateMesure: new Date()
    },
    dateCreation: new Date(),
    dateDerniereModification: new Date()
  },
  {
    id: '2',
    ins: '2 72 11 34 012 089 45',
    nom: 'Leroy',
    prenom: 'Marie',
    dateNaissance: new Date('1972-11-20'),
    sexe: 'F',
    groupeSanguin: 'A-',
    adresse: { ligne1: '5 avenue des Champs', codePostal: '69000', ville: 'Lyon', pays: 'France' },
    telephone: '0711223344',
    medecinTraitantId: 'U1',
    statut: 'actif',
    niveauUrgence: 'rouge',
    allergies: [],
    antecedents: ['HTA essentielle'],
    traitementEnCours: ['Amlodipine'],
    dernieresConstantes: {
      tensionSystolique: 210, tensionDiastolique: 120, // HTA sévère implique URGENCE ROUGE
      frequenceCardiaque: 95, temperature: 37.1, saturationO2: 98,
      poids: 65, taille: 165, dateMesure: new Date()
    },
    dateCreation: new Date(),
    dateDerniereModification: new Date()
  },
  {
    id: '3',
    ins: '1 90 01 13 111 003 77',
    nom: 'Moreau',
    prenom: 'Paul',
    dateNaissance: new Date('1990-01-15'),
    sexe: 'M',
    adresse: { ligne1: 'Chemin vicinal', codePostal: '13000', ville: 'Marseille', pays: 'France' },
    telephone: '0699887766',
    medecinTraitantId: 'U1',
    statut: 'actif',
    niveauUrgence: 'orange',
    allergies: [],
    antecedents: [],
    traitementEnCours: [],
    dateCreation: new Date(),
    dateDerniereModification: new Date()
  },
  {
    id: '4',
    ins: '2 65 08 99 015 090 12',
    nom: 'Simon',
    prenom: 'Claire',
    dateNaissance: new Date('1965-08-30'),
    sexe: 'F',
    adresse: { ligne1: '12 rue des Prés', codePostal: '44000', ville: 'Nantes', pays: 'France' },
    telephone: '0611223355',
    medecinTraitantId: 'U1',
    statut: 'actif',
    niveauUrgence: 'vert',
    allergies: [],
    antecedents: [],
    traitementEnCours: [],
    dernieresConstantes: {
      tensionSystolique: 120, tensionDiastolique: 80, frequenceCardiaque: 70,
      temperature: 37.0, saturationO2: 99, poids: 60, taille: 170, dateMesure: new Date()
    },
    dateCreation: new Date(),
    dateDerniereModification: new Date()
  },
  {
    id: '5',
    ins: '1 95 12 34 056 088 23',
    nom: 'Laurent',
    prenom: 'Alain',
    dateNaissance: new Date('1995-12-10'),
    sexe: 'M',
    adresse: { ligne1: 'Boulevard central', codePostal: '31000', ville: 'Toulouse', pays: 'France' },
    telephone: '0688776655',
    medecinTraitantId: 'U1',
    statut: 'actif',
    niveauUrgence: 'vert',
    allergies: [],
    antecedents: [],
    traitementEnCours: [],
    dateCreation: new Date(),
    dateDerniereModification: new Date()
  },
  {
    id: '6',
    ins: '2 40 05 88 019 011 14',
    nom: 'Garcia',
    prenom: 'Isabelle',
    dateNaissance: new Date('1940-05-05'),
    sexe: 'F',
    adresse: { ligne1: 'Rue des Fleurs', codePostal: '33000', ville: 'Bordeaux', pays: 'France' },
    telephone: '0600112233',
    medecinTraitantId: 'U1',
    statut: 'inactif',
    allergies: [],
    antecedents: [],
    traitementEnCours: [],
    dateCreation: new Date('2020-01-01'),
    dateDerniereModification: new Date('2022-01-01')
  },
  {
    id: '7',
    ins: '1 88 04 77 021 055 66',
    nom: 'Roux',
    prenom: 'Thierry',
    dateNaissance: new Date('1988-04-18'),
    sexe: 'M',
    groupeSanguin: 'AB+',
    adresse: { ligne1: '14 impasse', codePostal: '59000', ville: 'Lille', pays: 'France' },
    telephone: '0612341234',
    medecinTraitantId: 'U1',
    statut: 'actif',
    niveauUrgence: 'jaune',
    allergies: [
      { substance: 'Pénicilline', reaction: 'Choc anaphylactique', severite: 'severe', dateDeclaration: new Date('2010-01-01') },
      { substance: 'AINS', reaction: 'Eruption cutanée', severite: 'moderee', dateDeclaration: new Date('2015-05-12') }
    ],
    antecedents: [],
    traitementEnCours: [],
    dateCreation: new Date(),
    dateDerniereModification: new Date()
  },
  {
    id: '8',
    ins: '2 92 09 55 034 077 88',
    nom: 'Fournier',
    prenom: 'Elodie',
    dateNaissance: new Date('1992-09-22'),
    sexe: 'F',
    adresse: { ligne1: 'Place de la Mairie', codePostal: '34000', ville: 'Montpellier', pays: 'France' },
    telephone: '0698765432',
    medecinTraitantId: 'U1',
    statut: 'actif',
    niveauUrgence: 'vert',
    allergies: [],
    antecedents: ['Appendicectomie en 2010', 'Asthme infantile', 'Fracture du radius gauche'],
    traitementEnCours: [],
    dateCreation: new Date(),
    dateDerniereModification: new Date()
  }
];
