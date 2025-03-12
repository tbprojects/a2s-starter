import { Component } from '@angular/core';
import { SpaceshipItemComponent } from './components/spaceship-item/spaceship-item.component';

@Component({
  selector: 'app-spaceship-list',
  imports: [SpaceshipItemComponent],
  templateUrl: './spaceship-list.component.html',
  styleUrl: './spaceship-list.component.scss'
})
export class SpaceshipListComponent {

}
