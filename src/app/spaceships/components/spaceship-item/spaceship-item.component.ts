import { Component, input } from '@angular/core';
import { Spaceship } from '../../types/spaceship';

@Component({
  selector: 'app-spaceship-item',
  imports: [],
  templateUrl: './spaceship-item.component.html',
  styleUrl: './spaceship-item.component.scss'
})
export class SpaceshipItemComponent {
  spaceship = input.required<Spaceship>();
}
