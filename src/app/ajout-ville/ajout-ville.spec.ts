import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutVille } from './ajout-ville';

describe('AjoutVille', () => {
  let component: AjoutVille;
  let fixture: ComponentFixture<AjoutVille>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AjoutVille],
    }).compileComponents();

    fixture = TestBed.createComponent(AjoutVille);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
