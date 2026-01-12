import { TestBed } from '@angular/core/testing';

import { AircraftDataService } from './aircraft-data-service';

describe('AircraftDataService', () => {
  let service: AircraftDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AircraftDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
