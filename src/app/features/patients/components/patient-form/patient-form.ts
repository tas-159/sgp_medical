import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';

// ─── Validateur personnalisé ─────────────────────────────────────────────────
export function validateurDatePassee(ctrl: AbstractControl): ValidationErrors | null {
  if (!ctrl.value) return null;
  const dateSaisie = new Date(ctrl.value);
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  dateSaisie.setHours(0, 0, 0, 0);
  return dateSaisie.getTime() >= aujourdhui.getTime() ? { dateFuture: true } : null;
}

@Component({
  selector: 'app-patient-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.scss'
})
export class PatientForm implements OnInit {
  private fb = inject(FormBuilder);
  private patientService = inject(PatientService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  public patientForm!: FormGroup;
  public modeEdition = false;
  private patientCourantId: string | null = null;

  ngOnInit() {
    this.initialiserFormulaire();

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.modeEdition = true;
        this.patientCourantId = id;
        const patient = this.patientService.getPatientById(id);
        if (patient) {
          this.chargerDonneesPatient(patient);
        }
      }
    });
  }

  private initialiserFormulaire() {
    this.patientForm = this.fb.group({
      identite: this.fb.group({
        nom: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[a-zA-ZÀ-ÿ\s\-']+$/)]],
        prenom: ['', [Validators.required, Validators.minLength(2)]],
        dateNaissance: ['', [Validators.required, validateurDatePassee]],
        sexe: ['', Validators.required],
        ins: ['', [Validators.required, Validators.pattern(/^[12][0-9]{12}$/)]]
      }),
      coordonnees: this.fb.group({
        telephone: ['', [Validators.required, Validators.pattern(/^0[1-9](\s?\d{2}){4}$/)]],
        email: ['', Validators.email]
      }),
      adresse: this.fb.group({
        ligne1: ['', Validators.required],
        ligne2: [''],
        codePostal: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
        ville: ['', Validators.required],
        pays: ['France', Validators.required]
      }),
      medical: this.fb.group({
        groupeSanguin: [''],
        medecinTraitantId: ['', Validators.required],
        antecedents: this.fb.array([]),
        allergies: this.fb.array([])
      })
    });
  }

  // ─── Getters FormArray ────────────────────────────────────────────────────

  get antecedents(): FormArray {
    return this.patientForm.get('medical.antecedents') as FormArray;
  }

  get allergies(): FormArray {
    return this.patientForm.get('medical.allergies') as FormArray;
  }

  // ─── Gestionnaires Antécédents ────────────────────────────────────────────

  ajouterAntecedent(valeur = '') {
    this.antecedents.push(this.fb.control(valeur));
  }

  supprimerAntecedent(index: number) {
    this.antecedents.removeAt(index);
  }

  // ─── Gestionnaires Allergies ──────────────────────────────────────────────

  ajouterAllergie(substance = '', reaction = '', severite = 'moderee', dateDeclaration: Date = new Date()) {
    this.allergies.push(this.fb.group({
      substance: [substance, Validators.required],
      reaction: [reaction, Validators.required],
      severite: [severite],
      dateDeclaration: [dateDeclaration]
    }));
  }

  supprimerAllergie(index: number) {
    this.allergies.removeAt(index);
  }

  // ─── Préremplissage en mode Édition ──────────────────────────────────────

  private chargerDonneesPatient(patient: Patient) {
    let dateStr = '';
    if (patient.dateNaissance) {
      dateStr = new Date(patient.dateNaissance).toISOString().split('T')[0];
    }

    // Patient model: telephone & email are at root level, not in a coordonnees sub-object
    this.patientForm.patchValue({
      identite: {
        nom: patient.nom,
        prenom: patient.prenom,
        dateNaissance: dateStr,
        sexe: patient.sexe,
        ins: patient.ins
      },
      coordonnees: {
        telephone: patient.telephone || '',
        email: patient.email || ''
      },
      adresse: patient.adresse || { ligne1: '', ligne2: '', codePostal: '', ville: '', pays: 'France' },
      medical: {
        groupeSanguin: patient.groupeSanguin || '',
        medecinTraitantId: patient.medecinTraitantId || ''
      }
    });

    this.antecedents.clear();
    (patient.antecedents || []).forEach(ant => this.ajouterAntecedent(ant));

    this.allergies.clear();
    (patient.allergies || []).forEach(alg =>
      this.ajouterAllergie(alg.substance, alg.reaction, alg.severite, alg.dateDeclaration)
    );
  }

  // ─── Soumission ───────────────────────────────────────────────────────────

  onSoumettre() {
    if (this.patientForm.valid) {
      const v = this.patientForm.value;

      // Flatten the form groups back to the Patient model shape
      const patientSave: any = {
        ...v.identite,
        adresse: v.adresse,
        telephone: v.coordonnees.telephone,
        email: v.coordonnees.email,
        groupeSanguin: v.medical.groupeSanguin || undefined,
        medecinTraitantId: v.medical.medecinTraitantId,
        antecedents: v.medical.antecedents,
        allergies: v.medical.allergies,
        statut: 'actif',
        niveauUrgence: 'vert',
        traitementEnCours: []
      };

      if (this.modeEdition && this.patientCourantId) {
        const existing = this.patientService.getPatientById(this.patientCourantId);
        if (existing) {
          this.patientService.mettreAJourPatient({ ...existing, ...patientSave });
        }
      } else {
        this.patientService.ajouterPatient(patientSave);
      }

      this.router.navigate(['/patients']);
    } else {
      this.patientForm.markAllAsTouched();
    }
  }
}
