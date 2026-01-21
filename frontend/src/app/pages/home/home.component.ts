import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { MedecinService } from '../../services/medecin.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  patientCount = 0;
  medecinCount = 0;
  loading = true;

  constructor(
    private patientService: PatientService,
    private medecinService: MedecinService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    console.log('Home Component - Loading stats...');
    this.patientService.getAll().subscribe({
      next: (patients) => {
        console.log('Home Component - Patient count:', patients.length);
        this.patientCount = patients.length;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading patients:', err);
        this.loading = false;
      },
    });

    this.medecinService.getAll().subscribe({
      next: (medecins) => {
        console.log('Home Component - Medecin count:', medecins.length);
        this.medecinCount = medecins.length;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading medecins:', err);
        this.loading = false;
      },
    });
  }
}
