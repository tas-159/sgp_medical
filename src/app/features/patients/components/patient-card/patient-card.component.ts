import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Subject } from 'rxjs';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-card',
  templateUrl: './patient-card.component.html',
  styleUrls: ['./patient-card.component.scss'],
  standalone: false
})
export class PatientCardComponent implements OnInit, OnDestroy {
  @Input({ required: true }) patient!: Patient;
  @Input() showSensitiveData = false;
  
  @Output() patientSelected = new EventEmitter<Patient>();
  @Output() urgenceSignalee = new EventEmitter<{ patient: Patient; motif: string }>();

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    console.log(`[PatientCard] Affichage du patient avec INS : ${this.patient?.ins}`);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get age(): number {
    if (!this.patient?.dateNaissance) return 0;
    const dob = new Date(this.patient.dateNaissance);
    const today = new Date();
    let computedAge = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      computedAge--;
    }
    return computedAge;
  }

  get initiales(): string {
    if (!this.patient) return '';
    const fLetter = this.patient.prenom?.charAt(0) || '';
    const lLetter = this.patient.nom?.charAt(0) || '';
    return `${fLetter}${lLetter}`.toUpperCase();
  }

  signalerUrgence(motif: string): void {
    this.urgenceSignalee.emit({ patient: this.patient, motif });
  }

  voirDossier(): void {
    this.patientSelected.emit(this.patient);
  }
}
