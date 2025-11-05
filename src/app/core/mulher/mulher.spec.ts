import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mulher } from './mulher';

describe('Mulher', () => {
  let component: Mulher;
  let fixture: ComponentFixture<Mulher>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mulher]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mulher);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
