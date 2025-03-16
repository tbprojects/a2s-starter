import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { pilotHasInfoGuard } from './pilot-has-info.guard';

describe('pilotHasInfoGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => pilotHasInfoGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
