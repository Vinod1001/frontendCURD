import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildTable } from './child-table';

describe('ChildTable', () => {
  let component: ChildTable;
  let fixture: ComponentFixture<ChildTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
