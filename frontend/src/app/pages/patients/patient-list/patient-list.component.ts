import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { StatsService } from '../../../services/stats.service';
import { Patient } from '../../../models/patient.model';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss'],
})
export class PatientListComponent implements OnInit {
  patients: Patient[] = [];
  loading = true;
  successMessage = '';
  errorMessage = '';

  constructor(
    private patientService: PatientService,
    private statsService: StatsService
  ) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.loading = true;
    this.patientService.getAll().subscribe({
      next: (data) => {
        this.patients = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading patients:', err);
        this.errorMessage = 'Erreur lors du chargement des patients';
        this.loading = false;
      },
    });
  }

  deletePatient(id: number | undefined): void {
    if (!id) return;
    if (confirm('Êtes-vous sûr de vouloir supprimer ce patient?')) {
      this.patientService.delete(id).subscribe({
        next: () => {
          this.successMessage = 'Patient supprimé avec succès';
          this.loadPatients();
          this.statsService.refreshStats();
          setTimeout(() => (this.successMessage = ''), 5000);
        },
        error: (err) => {
          console.error('Error deleting patient:', err);
          this.errorMessage = 'Erreur lors de la suppression du patient';
          setTimeout(() => (this.errorMessage = ''), 5000);
        },
      });
    }
  }

  getImageUrl(imagePath: string | undefined): string {
    if (!imagePath) return '';
    return `http://localhost:9090/api/files/uploads/${imagePath}`;
  }
}
