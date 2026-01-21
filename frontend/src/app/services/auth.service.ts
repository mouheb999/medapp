// Injectable permet à Angular d'injecter ce service dans d'autres classes
// providedIn: 'root' => une seule instance (singleton) dans toute l'application
import { Injectable } from '@angular/core';

// HttpClient est utilisé pour communiquer avec l'API backend (Spring Boot)
import { HttpClient } from '@angular/common/http';

// Observable = flux de données asynchrone
// BehaviorSubject = Observable qui garde la dernière valeur émise
import { Observable, BehaviorSubject } from 'rxjs';

// map permet de transformer ou exploiter la réponse HTTP
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  // URL de base de l'API d'authentification (backend)
  private apiUrl = 'http://localhost:9090/api/auth';

  // Stocke l'utilisateur actuellement connecté
  // BehaviorSubject permet de partager l'état de connexion dans toute l'application
  private currentUserSubject: BehaviorSubject<any>;

  // Observable exposé aux composants (lecture seule)
  public currentUser$: Observable<any>;

  // HttpClient est injecté automatiquement par Angular
  constructor(private http: HttpClient) {

    // Initialisation de l'utilisateur à partir du localStorage
    // (utile après un refresh de la page)
    this.currentUserSubject = new BehaviorSubject<any>(
      this.getUserFromStorage()
    );

    // Transformation du BehaviorSubject en Observable
    this.currentUser$ = this.currentUserSubject.asObservable();
  }


// Cette méthode ENVOIE une requête HTTP vers l'API
  // L'appel réel est déclenché lorsque le composant fait subscribe()
  login(username: string, password: string): Observable<any> {

    // Création de l'objet envoyé au backend
    const credentials = { username, password };

    // Appel HTTP POST vers : http://localhost:9090/api/auth/login
    return this.http
      .post<any>(`${this.apiUrl}/login`, credentials)
      .pipe(

        // map permet d'exploiter la réponse avant de la renvoyer au composant
        map((response) => {

          // Si le backend retourne un token JWT
          if (response && response.token) {

            // Stockage du token pour l'authentification
            localStorage.setItem('token', response.token);

            // Stockage des informations utilisateur
            localStorage.setItem('user', JSON.stringify(response));

            // Mise à jour de l'utilisateur courant
            // Tous les composants abonnés sont automatiquement notifiés
            this.currentUserSubject.next(response);
          }

          // La réponse est renvoyée au composant
          return response;
        })
      );
  }

  // Enregistre un nouvel utilisateur
  register(username: string, email: string, password: string): Observable<any> {

    // Données envoyées au backend
    const userData = { username, email, password };

    // Appel HTTP POST vers : http://localhost:9090/api/auth/register
    return this.http
      .post<any>(`${this.apiUrl}/register`, userData)
      .pipe(
        // Ici, aucune transformation complexe n'est nécessaire
        map((response) => response)
      );
  }

  // Déconnecte l'utilisateur
  logout(): void {

    // Suppression du token et des données utilisateur
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // Notifier toute l'application que l'utilisateur est déconnecté
    this.currentUserSubject.next(null);
  }

  

  // Récupère le token JWT depuis le localStorage
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Vérifie si l'utilisateur est authentifié
  // !! convertit la valeur en booléen
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Retourne l'utilisateur actuellement connecté
  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  // Récupère l'utilisateur depuis le localStorage
  // Utilisé au démarrage de l'application
  private getUserFromStorage(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}
