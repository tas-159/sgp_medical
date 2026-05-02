import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subject, interval } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';
import { MOCK_PATIENTS } from '../../../features/patients/data/mock-patients';
import { Patient } from '../../../features/patients/models/patient.model';
import { PatientsModule } from '../../../features/patients/patients-module';

@Component({
  selector: 'app-tableau-de-bord',
  imports: [CommonModule, PatientsModule, RouterLink],
  templateUrl: './tableau-de-bord.html',
  styleUrl: './tableau-de-bord.scss'
})
export class TableauDeBord implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  public patients = MOCK_PATIENTS;
  public showSensitive = false;
  public activeFilter: 'tous' | 'rouge' | 'orange' | 'jaune' | 'vert' = 'tous';
  public heureActuelle = '';
  public dateActuelle = '';
  public selectedPatient: Patient | null = null;

  get stats() {
    return {
      total:        this.patients.length,
      rouge:        this.patients.filter(p => p.niveauUrgence === 'rouge').length,
      orange:       this.patients.filter(p => p.niveauUrgence === 'orange').length,
      jaune:        this.patients.filter(p => p.niveauUrgence === 'jaune').length,
      vert:         this.patients.filter(p => p.niveauUrgence === 'vert' || !p.niveauUrgence).length,
      avecAllergies: this.patients.filter(p => p.allergies && p.allergies.length > 0).length,
      inactifs:      this.patients.filter(p => p.statut === 'inactif').length,
    };
  }

  get patientsFiltres(): Patient[] {
    if (this.activeFilter === 'tous') return this.patients;
    return this.patients.filter(p => p.niveauUrgence === this.activeFilter);
  }

  ngOnInit() {
    interval(1000).pipe(
      takeUntil(this.destroy$),
      map(() => new Date())
    ).subscribe(now => {
      this.heureActuelle = now.toLocaleTimeString('fr-FR');
      this.dateActuelle  = now.toLocaleDateString('fr-FR', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      });
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  setFilter(f: 'tous' | 'rouge' | 'orange' | 'jaune' | 'vert') {
    this.activeFilter = f;
  }

  onPatientSelected(patient: Patient) {
    this.selectedPatient = patient;
  }

  onUrgenceSignalee(event: { patient: Patient; motif: string }) {
    console.warn(`🚨 [Urgence] Patient ${event.patient.nom} — ${event.motif}`);
  }

  closeDetailPanel() {
    this.selectedPatient = null;
  }

  getTriageClass(niveau?: string): string {
    const map: Record<string, string> = {
      rouge: 'stat-rouge', orange: 'stat-orange', jaune: 'stat-jaune', vert: 'stat-vert'
    };
    return map[niveau ?? ''] || 'stat-vert';
  }
}
