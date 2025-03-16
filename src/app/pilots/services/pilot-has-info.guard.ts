import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { PilotService } from './pilot.service';
import { lastValueFrom } from 'rxjs';
import { NotificationService } from '../../common/services/notification.service';

export const pilotHasInfoGuard: CanActivateFn = async (route, state) => {
  const service = inject(PilotService);
  const router = inject(Router);
  const notificationService = inject(NotificationService);
  const id = route.params['id'];

  const pilot = await lastValueFrom(
    service.getPilot(id)
  );

  if (!pilot.attrs.infoUrl) {
    notificationService.info('Uzupełnij link do informacji o pilocie');
    return router.createUrlTree(['pilots', id, 'form']);
  }

  route.data = {...route.data, pilot};
  return true;
};
