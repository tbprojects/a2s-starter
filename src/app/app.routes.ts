import { Routes } from '@angular/router';
import { SpaceshipListComponent } from './spaceships/spaceship-list.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'spaceships',
    pathMatch: 'full'
  },
  {
    path: 'spaceships',
    component: SpaceshipListComponent
  },
];
