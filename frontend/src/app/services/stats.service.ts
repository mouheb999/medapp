import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { PatientService } from './patient.service';
import { MedecinService } from './medecin.service';

@Injectable({
  providedIn: 'root',
})
export class StatsService {
  private patientCountSubject = new BehaviorSubject<number>(0);
  private medecinCountSubject = new BehaviorSubject<number>(0);

  patientCount$ = this.patientCountSubject.asObservable();
  medecinCount$ = this.medecinCountSubject.asObservable();

  constructor(
    private patientService: PatientService,
    private medecinService: MedecinService
  ) {
    this.loadStats();
  }

  loadStats(): void {
    this.patientService.getAll().subscribe({
      next: (patients) => {
        console.log('Stats Service - Patient count updated:', patients.length);
        this.patientCountSubject.next(patients.length);
      },
      error: (err) => {
        console.error('Error loading patient count:', err);
      },
    });

    this.medecinService.getAll().subscribe({
      next: (medecins) => {
        console.log('Stats Service - Medecin count updated:', medecins.length);
        this.medecinCountSubject.next(medecins.length);
      },
      error: (err) => {
        console.error('Error loading medecin count:', err);
      },
    });
  }

  refreshStats(): void {
    console.log('Stats Service - Refreshing stats...');
    this.loadStats();
  }

  getPatientCount(): Observable<number> {
    return this.patientCount$;
  }

  getMedecinCount(): Observable<number> {
    return this.medecinCount$;
  }
}
