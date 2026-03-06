import { TestBed } from '@angular/core/testing';

import { DelarService } from './delar.service';

describe('DelarService', () => {
  let service: DelarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DelarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
