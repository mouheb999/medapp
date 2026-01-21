import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { MedecinService } from '../../../services/medecin.service';
import { PatientService } from '../../../services/patient.service';
import { Medecin } from '../../../models/medecin.model';
import { Patient } from '../../../models/patient.model';

@Component({
  selector: 'app-medecin-patients',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './medecin-patients.component.html',
  styleUrls: ['./medecin-patients.component.scss'],
})
export class MedecinPatientsComponent implements OnInit {
  medecin: Medecin | null = null;
  patients: Patient[] = [];
  loading = true;
  errorMessage = '';
  medecinId: number | null = null;

  constructor(
    private medecinService: MedecinService,
    private patientService: PatientService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.medecinId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadMedecin();
    this.loadPatients();
  }

  loadMedecin(): void {
    if (!this.medecinId) return;
    this.medecinService.getById(this.medecinId).subscribe({
      next: (data) => {
        this.medecin = data;
      },
      error: (err) => {
        console.error('Error loading medecin:', err);
        this.errorMessage = 'Erreur lors du chargement du médecin';
      },
    });
  }

  loadPatients(): void {
    if (!this.medecinId) return;
    this.patientService.getAll().subscribe({
      next: (allPatients) => {
        this.patients = allPatients.filter(
          (p) => p.medecin?.id === this.medecinId
        );
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading patients:', err);
        this.errorMessage = 'Erreur lors du chargement des patients';
        this.loading = false;
      },
    });
  }

  getImageUrl(imagePath: string | undefined): string {
    if (!imagePath) return '';
    return `http://localhost:9090/api/files/uploads/${imagePath}`;
  }
}
