import { TestBed } from '@angular/core/testing';

import { Metier } from './metier';

describe('Metier', () => {
  let service: Metier;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Metier);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
