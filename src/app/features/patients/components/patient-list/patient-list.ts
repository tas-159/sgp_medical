import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MOCK_PATIENTS } from '../../data/mock-patients';
import { PatientCardComponent } from '../../components/patient-card/patient-card.component';
import { PatientsModule } from '../../patients-module';

@Component({
  selector: 'app-patient-list',
  imports: [CommonModule, RouterLink, PatientsModule],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.scss'
})
export class PatientList {
  patients = MOCK_PATIENTS;
}
