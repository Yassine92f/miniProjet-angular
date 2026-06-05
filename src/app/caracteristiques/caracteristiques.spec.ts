import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Caracteristiques } from './caracteristiques';

describe('Caracteristiques', () => {
  let component: Caracteristiques;
  let fixture: ComponentFixture<Caracteristiques>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Caracteristiques],
    }).compileComponents();

    fixture = TestBed.createComponent(Caracteristiques);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
