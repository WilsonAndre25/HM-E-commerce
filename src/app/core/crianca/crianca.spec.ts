import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Crianca } from './crianca';

describe('Crianca', () => {
  let component: Crianca;
  let fixture: ComponentFixture<Crianca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Crianca]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Crianca);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
