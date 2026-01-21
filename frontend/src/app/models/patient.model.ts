import { Medecin } from './medecin.model';

export interface Patient {
  id?: number;
  nom: string;
  age: number;
  medecin?: Medecin;
  imagePath?: string;
  rapport?: string;
}
