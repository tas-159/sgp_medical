import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuditService } from '../../../../core/services/audit.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient-detail',
  imports: [CommonModule],
  templateUrl: './patient-detail.html',
  styleUrl: './patient-detail.scss'
})
export class PatientDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private auditService = inject(AuditService);

  public patientId: string = '';
  public ongletActif: string = 'dossier';

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (!id) {
        this.router.navigate(['/patients']);
        return;
      }
      this.patientId = id;
      this.auditService.log('CONSULTATION_DOSSIER', this.patientId);
    });

    this.route.queryParamMap.subscribe(qParams => {
      this.ongletActif = qParams.get('onglet') || 'dossier';
    });
  }

  changerOnglet(onglet: string) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { onglet },
      queryParamsHandling: 'merge'
    });
  }
}
