import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  submitted = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.form.invalid) {
      return;
    }

    this.loading = true;
    const { username, password } = this.form.value;

    this.authService.login(username, password).subscribe({
      next: (response) => {
        console.log('Login component - Login successful, navigating to home');
        this.loading = false;
        this.router.navigate(['/home']).then((success) => {
          console.log('Navigation success:', success);
        });
      },
      error: (err) => {
        console.error('Login error:', err);
        this.errorMessage = 'Identifiants invalides';
        this.loading = false;
      },
    });
  }
}
