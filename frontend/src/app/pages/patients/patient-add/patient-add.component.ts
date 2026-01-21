import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { MedecinService } from '../../../services/medecin.service';
import { StatsService } from '../../../services/stats.service';
import { Medecin } from '../../../models/medecin.model';
import { Patient } from '../../../models/patient.model';

@Component({
  selector: 'app-patient-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './patient-add.component.html',
  styleUrls: ['./patient-add.component.scss'],
})
export class PatientAddComponent implements OnInit {
  form!: FormGroup;
  medecins: Medecin[] = [];
  loading = true;
  submitting = false;
  errorMessage = '';
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private medecinService: MedecinService,
    private statsService: StatsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMedecins();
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
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading medecins:', err);
        this.errorMessage = 'Erreur lors du chargement des médecins';
        this.loading = false;
      },
    });
  }

  onFileSelected(event: Event): void {
    const target = event.target as HTMLInputElement;
    const files = target.files;
    if (files && files.length > 0) {
      this.selectedFile = files[0];
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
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
          this.createPatient(patient);
        },
        error: (err) => {
          console.error('Error uploading image:', err);
          this.errorMessage = 'Erreur lors du téléchargement de l\'image';
          this.submitting = false;
        },
      });
    } else {
      this.createPatient(patient);
    }
  }

  private createPatient(patient: any): void {
    this.patientService.create(patient).subscribe({
      next: () => {
        this.statsService.refreshStats();
        this.router.navigate(['/patients']);
      },
      error: (err) => {
        console.error('Error creating patient:', err);
        this.errorMessage = 'Erreur lors de la création du patient';
        this.submitting = false;
      },
    });
  }
}
