import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Homen } from './homen';

describe('Homen', () => {
  let component: Homen;
  let fixture: ComponentFixture<Homen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Homen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
