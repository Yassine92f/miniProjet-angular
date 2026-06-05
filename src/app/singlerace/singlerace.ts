import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Ville } from '../models/ville';

@Component({
  selector: 'app-singlerace',
  imports: [],
  templateUrl: './singlerace.html',
  styleUrl: './singlerace.css',
})
export class Singlerace {
  @Input() ville!: Ville;
  @Output() retour = new EventEmitter<void>();

  onRetour() {
    this.retour.emit();
  }
}
