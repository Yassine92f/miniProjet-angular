import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Ville } from '../models/ville';
import { VilleService } from '../services/ville';
import { Singlerace } from '../singlerace/singlerace';

@Component({
  selector: 'app-races',
  imports: [NgClass, FormsModule, Singlerace, RouterLink],
  templateUrl: './races.html',
  styleUrl: './races.css',
})
export class Races {
  private villeService = inject(VilleService);

  // On convertit l'Observable du service en signal
  villes = toSignal(this.villeService.villesObservable, { initialValue: [] as Ville[] });

  selectedIndex: number | null = null;

  onSwitch(index: number) {
    this.villeService.switchEtat(index);
  }

  onDetails(index: number) {
    this.selectedIndex = index;
  }

  onRetour() {
    this.selectedIndex = null;
  }

  onDelete(nom: string) {
    this.villeService.deleteVille(nom);
  }

  onSearch(terme: string) {
    this.villeService.search(terme);
  }
}
