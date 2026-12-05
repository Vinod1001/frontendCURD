import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Allcodepast } from './allcodepast';

describe('Allcodepast', () => {
  let component: Allcodepast;
  let fixture: ComponentFixture<Allcodepast>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Allcodepast]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Allcodepast);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
