import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { pilotResolver } from './pilot.resolver';
import { Pilot } from '../types/pilot';

describe('pilotResolver', () => {
  const executeResolver: ResolveFn<Pilot> = (...resolverParameters) =>
      TestBed.runInInjectionContext(() => pilotResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
