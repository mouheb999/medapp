import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { MedecinService } from '../../../services/medecin.service';

@Component({
  selector: 'app-medecin-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './medecin-edit.component.html',
  styleUrls: ['./medecin-edit.component.scss'],
})
export class MedecinEditComponent implements OnInit {
  form!: FormGroup;
  loading = true;
  submitting = false;
  errorMessage = '';
  medecinId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private medecinService: MedecinService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.medecinId = Number(this.route.snapshot.paramMap.get('id'));
    this.initForm();
    this.loadMedecin();
  }

  initForm(): void {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      specialite: ['', Validators.required],
    });
  }

  loadMedecin(): void {
    if (!this.medecinId) return;
    this.medecinService.getById(this.medecinId).subscribe({
      next: (medecin) => {
        this.form.patchValue({
          nom: medecin.nom,
          specialite: medecin.specialite,
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading medecin:', err);
        this.errorMessage = 'Erreur lors du chargement du médecin';
        this.loading = false;
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid || !this.medecinId) {
      this.errorMessage = 'Veuillez remplir tous les champs requis';
      return;
    }

    this.submitting = true;
    const medecin = this.form.value;

    this.medecinService.update(this.medecinId, medecin).subscribe({
      next: () => {
        this.router.navigate(['/medecins']);
      },
      error: (err) => {
        console.error('Error updating medecin:', err);
        this.errorMessage = 'Erreur lors de la mise à jour du médecin';
        this.submitting = false;
      },
    });
  }
}
