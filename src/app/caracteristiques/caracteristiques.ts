import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-caracteristiques',
  imports: [],
  templateUrl: './caracteristiques.html',
  styleUrl: './caracteristiques.css',
})
export class Caracteristiques implements OnInit {
  chevalName: string = 'belzebuth';
  chevalType: string = 'pur-sang';

  constructor() {}

  ngOnInit() {}
}
