import { Patient } from './patient.model';

export interface Medecin {
  id?: number;
  nom: string;
  specialite: string;
  patients?: Patient[];
}
