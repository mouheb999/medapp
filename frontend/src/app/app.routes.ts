import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { HomeComponent } from './pages/home/home.component';
import { PatientListComponent } from './pages/patients/patient-list/patient-list.component';
import { PatientAddComponent } from './pages/patients/patient-add/patient-add.component';
import { PatientEditComponent } from './pages/patients/patient-edit/patient-edit.component';
import { PatientDetailsComponent } from './pages/patients/patient-details/patient-details.component';
import { PatientWriteReportComponent } from './pages/patients/patient-write-report/patient-write-report.component';
import { MedecinListComponent } from './pages/medecins/medecin-list/medecin-list.component';
import { MedecinAddComponent } from './pages/medecins/medecin-add/medecin-add.component';
import { MedecinEditComponent } from './pages/medecins/medecin-edit/medecin-edit.component';
import { MedecinPatientsComponent } from './pages/medecins/medecin-patients/medecin-patients.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'patients', component: PatientListComponent, canActivate: [AuthGuard] },
  { path: 'patients/add', component: PatientAddComponent, canActivate: [AuthGuard] },
  { path: 'patients/:id/edit', component: PatientEditComponent, canActivate: [AuthGuard] },
  { path: 'patients/:id/report', component: PatientWriteReportComponent, canActivate: [AuthGuard] },
  { path: 'patients/:id', component: PatientDetailsComponent, canActivate: [AuthGuard] },
  { path: 'medecins', component: MedecinListComponent, canActivate: [AuthGuard] },
  { path: 'medecins/add', component: MedecinAddComponent, canActivate: [AuthGuard] },
  { path: 'medecins/:id/edit', component: MedecinEditComponent, canActivate: [AuthGuard] },
  { path: 'medecins/:id/patients', component: MedecinPatientsComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' },
];
