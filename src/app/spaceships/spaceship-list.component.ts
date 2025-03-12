import { Component } from '@angular/core';
import { SpaceshipItemComponent } from './components/spaceship-item/spaceship-item.component';
import { spaceships } from '../../../api/db.json';

@Component({
  selector: 'app-spaceship-list',
  imports: [SpaceshipItemComponent],
  templateUrl: './spaceship-list.component.html',
  styleUrl: './spaceship-list.component.scss'
})
export class SpaceshipListComponent {
  spaceships() {
    return spaceships;
  }
}
