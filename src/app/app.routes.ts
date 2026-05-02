import { Routes } from '@angular/router';

import { TableauDeBord } from './core/components/tableau-de-bord/tableau-de-bord';
import { PatientList } from './features/patients/components/patient-list/patient-list';
import { PatientDetail } from './features/patients/components/patient-detail/patient-detail';
import { PatientForm } from './features/patients/components/patient-form/patient-form';
import { Connexion } from './core/components/connexion/connexion';
import { AccesRefuse } from './core/components/acces-refuse/acces-refuse';
import { PageIntrouvable } from './core/components/page-introuvable/page-introuvable';

import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/tableau-de-bord', pathMatch: 'full' },
  { path: 'tableau-de-bord', component: TableauDeBord },
  
  // Patients Routes
  { path: 'patients', component: PatientList, canActivate: [authGuard] },
  { path: 'patients/nouveau', component: PatientForm, canActivate: [authGuard] },
  { path: 'patients/:id', component: PatientDetail, canActivate: [authGuard] },
  { path: 'patients/:id/modifier', component: PatientForm, canActivate: [authGuard] },

  // System Routes
  { path: 'connexion', component: Connexion },
  { path: 'acces-refuse', component: AccesRefuse },

  // Lazy Loaded Modules
  { 
    path: 'consultations', 
    loadChildren: () => import('./features/consultations/consultations-module').then(m => m.ConsultationsModule),
    canActivate: [authGuard]
  },
  { 
    path: 'ordonnances', 
    loadChildren: () => import('./features/ordonnances/ordonnances-module').then(m => m.OrdonnancesModule),
    canActivate: [authGuard]
  },
  { 
    path: 'admin', 
    loadChildren: () => import('./features/admin/admin-module').then(m => m.AdminModule),
    canActivate: [authGuard, roleGuard],
    data: { rolesRequis: ['admin'] }
  },

  // Fallback
  { path: '**', component: PageIntrouvable }
];
