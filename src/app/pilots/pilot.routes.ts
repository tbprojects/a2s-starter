import { Routes } from '@angular/router';
import { PilotListComponent } from './pilot-list.component';
import { PilotFormComponent } from './components/pilot-form/pilot-form.component';
import { PilotInfoComponent } from './components/pilot-info/pilot-info.component';
import { pilotResolver } from './services/pilot.resolver';
import { pilotHasInfoGuard } from './services/pilot-has-info.guard';

export const pilotRoutes: Routes = [
  {
    path: '',
    loadComponent: () => PilotListComponent,
    children: [
      {path: ':id/form', component: PilotFormComponent, resolve: {pilot: pilotResolver}},
      {path: ':id/info', component: PilotInfoComponent, canActivate: [pilotHasInfoGuard]},
    ],
  },
]
