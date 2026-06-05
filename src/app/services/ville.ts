import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { Ville } from '../models/ville';

@Injectable({
  providedIn: 'root',
})
export class VilleService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/villes';

  private villeSubject = new BehaviorSubject<Ville[]>([]);
  public villesObservable = this.villeSubject.asObservable();

  constructor() {
    this.loadVilles();
  }

  // LIRE : charger toute la liste (GET)
  loadVilles() {
    this.http.get<Ville[]>(this.url).subscribe(villes => {
      this.villeSubject.next(villes);
    });
  }

  // CRÉER : ajouter une ville (POST)
  addVille(ville: Ville) {
    this.http.post<Ville>(this.url, ville).subscribe(() => this.loadVilles());
  }


  getVille(nom: string) {
    return this.http.get<Ville>(`${this.url}/${nom}`);
  }
  
  // MODIFIER : changer l'état d'une ville (PUT)
  switchEtat(index: number) {
    const ville = this.villeSubject.getValue()[index];
    const maj: Ville = {
      ...ville,
      etat: ville.etat === 'eteint' ? 'allume' : 'eteint',
    };
    this.http.put<Ville>(this.url, maj).subscribe(() => this.loadVilles());
  }

  // SUPPRIMER : par son nom (DELETE)
  deleteVille(nom: string) {
    this.http.delete(`${this.url}/${nom}`).subscribe(() => this.loadVilles());
  }

  // RECHERCHER : par une partie du nom (GET)
  search(terme: string) {
    if (!terme) {
      this.loadVilles();
      return;
    }
    this.http.get<Ville[]>(`${this.url}/recherche?terme=${terme}`).subscribe(villes => {
      this.villeSubject.next(villes);
    });
  }
}
