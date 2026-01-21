import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MedecinService } from '../../../services/medecin.service';
import { PatientService } from '../../../services/patient.service';
import { Medecin } from '../../../models/medecin.model';

interface MedecinWithPatientCount extends Medecin {
  patientCount?: number;
}

@Component({
  selector: 'app-medecin-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './medecin-list.component.html',
  styleUrls: ['./medecin-list.component.scss'],
})
export class MedecinListComponent implements OnInit {
  medecins: MedecinWithPatientCount[] = [];
  loading = true;
  successMessage = '';
  errorMessage = '';

  constructor(
    private medecinService: MedecinService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.loadMedecins();
  }

  loadMedecins(): void {
    this.loading = true;
    this.medecinService.getAll().subscribe({
      next: (data) => {
        this.medecins = data;
        this.loadPatientCounts();
      },
      error: (err) => {
        console.error('Error loading medecins:', err);
        this.errorMessage = 'Erreur lors du chargement des médecins';
        this.loading = false;
      },
    });
  }

  loadPatientCounts(): void {
    this.patientService.getAll().subscribe({
      next: (patients) => {
        this.medecins.forEach((medecin) => {
          medecin.patientCount = patients.filter(
            (p) => p.medecin?.id === medecin.id
          ).length;
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading patient counts:', err);
        this.loading = false;
      },
    });
  }

  deleteMedecin(id: number | undefined): void {
    if (!id) return;
    if (confirm('Êtes-vous sûr de vouloir supprimer ce médecin?')) {
      this.medecinService.delete(id).subscribe({
        next: () => {
          this.successMessage = 'Médecin supprimé avec succès';
          this.loadMedecins();
          setTimeout(() => (this.successMessage = ''), 5000);
        },
        error: (err) => {
          console.error('Error deleting medecin:', err);
          this.errorMessage = 'Erreur lors de la suppression du médecin';
          setTimeout(() => (this.errorMessage = ''), 5000);
        },
      });
    }
  }
}
