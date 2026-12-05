import { TestBed } from '@angular/core/testing';

import { Sertest } from './sertest';

describe('Sertest', () => {
  let service: Sertest;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Sertest);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
