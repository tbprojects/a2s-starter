import { Routes } from '@angular/router';
import { SpaceshipListComponent } from './spaceships/spaceship-list.component';
import { PilotListComponent } from './pilots/pilot-list.component';
import { PageNotFoundComponent } from './common/components/page-not-found/page-not-found.component';

function withTitle(pageTitle: string) {
  return `Angular Starter | ${pageTitle}`;
}

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'spaceships',
    pathMatch: 'full'
  },
  {
    path: 'spaceships',
    component: SpaceshipListComponent,
    title: withTitle('Statki')
  },
  {
    path: 'pilots',
    component: PilotListComponent,
    title: withTitle('Piloci')
  },
  {
    path: '**',
    component: PageNotFoundComponent,
    title: withTitle('404')
  }
];
