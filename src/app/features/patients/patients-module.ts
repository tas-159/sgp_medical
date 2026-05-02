import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PatientsRoutingModule } from './patients-routing-module';
import { PatientCardComponent } from './components/patient-card/patient-card.component';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [PatientCardComponent],
  imports: [CommonModule, PatientsRoutingModule, SharedModule],
  exports: [PatientCardComponent]
})
export class PatientsModule {}
