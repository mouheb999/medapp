import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MedecinService } from '../../../services/medecin.service';

@Component({
  selector: 'app-medecin-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './medecin-add.component.html',
  styleUrls: ['./medecin-add.component.scss'],
})
export class MedecinAddComponent implements OnInit {
  form!: FormGroup;
  submitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private medecinService: MedecinService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      specialite: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs requis';
      return;
    }

    this.submitting = true;
    const medecin = this.form.value;

    this.medecinService.create(medecin).subscribe({
      next: () => {
        this.router.navigate(['/medecins']);
      },
      error: (err) => {
        console.error('Error creating medecin:', err);
        this.errorMessage = 'Erreur lors de la création du médecin';
        this.submitting = false;
      },
    });
  }
}
