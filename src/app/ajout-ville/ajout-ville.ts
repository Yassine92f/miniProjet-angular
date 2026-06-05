import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { VilleService } from '../services/ville';

@Component({
  selector: 'app-ajout-ville',
  imports: [ReactiveFormsModule],
  templateUrl: './ajout-ville.html',
  styleUrl: './ajout-ville.css',
})
export class AjoutVille {
  private villeService = inject(VilleService);
  private router = inject(Router);

  villeForm = new FormGroup({
    nom: new FormControl('', { nonNullable: true, validators: Validators.required }),
    etat: new FormControl<'eteint' | 'allume'>('eteint', { nonNullable: true }),
    specialite: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  onSubmit() {
    if (this.villeForm.invalid) {
      return;
    }
    this.villeService.addVille(this.villeForm.getRawValue());
    this.router.navigate(['/races']);
  }
}
