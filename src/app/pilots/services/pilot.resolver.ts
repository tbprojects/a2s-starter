import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { PilotService } from './pilot.service';
import { Pilot } from '../types/pilot';

export const pilotResolver: ResolveFn<Pilot> = (route, state) => {
  const service = inject(PilotService);
  const id = route.params['id'];
  return id === 'new' ? new Pilot() : service.getPilot(id);
};
