import { Routes } from '@angular/router';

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
    loadComponent: () =>
      import('./spaceships/spaceship-list.component').then((m) => m.SpaceshipListComponent),
    title: withTitle('Statki')
  },
  {
    path: 'pilots',
    loadChildren: () =>
      import('./pilots/pilot.routes').then((m) => m.pilotRoutes),
    title: withTitle('Piloci'),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./common/components/page-not-found/page-not-found.component').then((m) => m.PageNotFoundComponent),
    title: withTitle('404')
  }
];
