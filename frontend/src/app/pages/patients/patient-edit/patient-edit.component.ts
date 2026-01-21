import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { MedecinService } from '../../../services/medecin.service';
import { Medecin } from '../../../models/medecin.model';
import { Patient } from '../../../models/patient.model';

@Component({
  selector: 'app-patient-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './patient-edit.component.html',
  styleUrls: ['./patient-edit.component.scss'],
})
export class PatientEditComponent implements OnInit {
  form!: FormGroup;
  medecins: Medecin[] = [];
  loading = true;
  submitting = false;
  errorMessage = '';
  patientId: number | null = null;
  currentImagePath: string | null = null;
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private medecinService: MedecinService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.patientId = Number(this.route.snapshot.paramMap.get('id'));
    this.initForm();
    this.loadMedecins();
    this.loadPatient();
  }

  initForm(): void {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(0), Validators.max(150)]],
      medecin: ['', Validators.required],
    });
  }

  loadMedecins(): void {
    this.medecinService.getAll().subscribe({
      next: (data) => {
        this.medecins = data;
      },
      error: (err) => {
        console.error('Error loading medecins:', err);
        this.errorMessage = 'Erreur lors du chargement des médecins';
      },
    });
  }

  loadPatient(): void {
    if (!this.patientId) return;
    this.patientService.getById(this.patientId).subscribe({
      next: (patient) => {
        this.form.patchValue({
          nom: patient.nom,
          age: patient.age,
          medecin: patient.medecin?.id,
        });
        this.currentImagePath = patient.imagePath || null;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading patient:', err);
        this.errorMessage = 'Erreur lors du chargement du patient';
        this.loading = false;
      },
    });
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit(): void {
    if (this.form.invalid || !this.patientId) {
      this.errorMessage = 'Veuillez remplir tous les champs requis';
      return;
    }

    this.submitting = true;
    const formValue = this.form.value;
    const patient: any = {
      nom: formValue.nom,
      age: parseInt(formValue.age, 10),
      medecin: { id: parseInt(formValue.medecin, 10) },
    };

    if (this.selectedFile) {
      this.patientService.uploadImage(this.selectedFile).subscribe({
        next: (response: any) => {
          patient.imagePath = response.filename;
          this.updatePatient(patient);
        },
        error: (err) => {
          console.error('Error uploading image:', err);
          this.errorMessage = 'Erreur lors du téléchargement de l\'image';
          this.submitting = false;
        },
      });
    } else {
      if (this.currentImagePath) {
        patient.imagePath = this.currentImagePath;
      }
      this.updatePatient(patient);
    }
  }

  private updatePatient(patient: any): void {
    if (!this.patientId) return;
    this.patientService.update(this.patientId, patient).subscribe({
      next: () => {
        this.router.navigate(['/patients']);
      },
      error: (err) => {
        console.error('Error updating patient:', err);
        this.errorMessage = 'Erreur lors de la mise à jour du patient';
        this.submitting = false;
      },
    });
  }
}
