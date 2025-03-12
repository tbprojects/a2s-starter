import { Component } from '@angular/core';
import { spaceships } from '../../../../../api/db.json';

@Component({
  selector: 'app-spaceship-item',
  imports: [],
  templateUrl: './spaceship-item.component.html',
  styleUrl: './spaceship-item.component.scss'
})
export class SpaceshipItemComponent {
  spaceship() {
    return spaceships[0];
  }
}
