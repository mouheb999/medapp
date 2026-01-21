import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { Patient } from '../../../models/patient.model';

@Component({
  selector: 'app-patient-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-details.component.html',
  styleUrls: ['./patient-details.component.scss'],
})
export class PatientDetailsComponent implements OnInit {
  patient: Patient | null = null;
  loading = true;
  errorMessage = '';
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
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading patient:', err);
        this.errorMessage = 'Erreur lors du chargement du patient';
        this.loading = false;
      },
    });
  }

  deletePatient(): void {
    if (!this.patientId) return;
    if (confirm('Êtes-vous sûr de vouloir supprimer ce patient?')) {
      this.patientService.delete(this.patientId).subscribe({
        next: () => {
          this.router.navigate(['/patients']);
        },
        error: (err) => {
          console.error('Error deleting patient:', err);
          this.errorMessage = 'Erreur lors de la suppression du patient';
        },
      });
    }
  }

  getImageUrl(imagePath: string | undefined): string {
    if (!imagePath) return '';
    return `http://localhost:9090/api/files/uploads/${imagePath}`;
  }
}
