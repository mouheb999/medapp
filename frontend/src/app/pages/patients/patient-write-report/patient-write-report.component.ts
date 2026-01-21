import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { Patient } from '../../../models/patient.model';

@Component({
  selector: 'app-patient-write-report',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './patient-write-report.component.html',
  styleUrls: ['./patient-write-report.component.scss'],
})
export class PatientWriteReportComponent implements OnInit {
  patient: Patient | null = null;
  reportText = '';
  loading = true;
  saving = false;
  errorMessage = '';
  successMessage = '';
  patientId: number | null = null;

  constructor(
    private patientService: PatientService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.patientId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadPatient();
  }

  loadPatient(): void {
    if (!this.patientId) return;
    this.patientService.getById(this.patientId).subscribe({
      next: (data) => {
        this.patient = data;
        this.reportText = data.rapport || '';
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading patient:', err);
        this.errorMessage = 'Erreur lors du chargement du patient';
        this.loading = false;
      },
    });
  }

  saveReport(): void {
    if (!this.patientId || !this.patient) return;
    
    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const updatedPatient = { ...this.patient, rapport: this.reportText };
    this.patientService.update(this.patientId, updatedPatient).subscribe({
      next: () => {
        this.successMessage = 'Rapport enregistré avec succès!';
        this.saving = false;
        setTimeout(() => {
          this.router.navigate(['/patients', this.patientId]);
        }, 1500);
      },
      error: (err) => {
        console.error('Error saving report:', err);
        this.errorMessage = 'Erreur lors de la sauvegarde du rapport';
        this.saving = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/patients', this.patientId]);
  }
}
