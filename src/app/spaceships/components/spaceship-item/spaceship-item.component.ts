import { Component, input, output } from '@angular/core';
import { Spaceship } from '../../types/spaceship';

@Component({
  selector: 'app-spaceship-item',
  imports: [],
  templateUrl: './spaceship-item.component.html',
  styleUrl: './spaceship-item.component.scss'
})
export class SpaceshipItemComponent {
  spaceship = input.required<Spaceship>();
  change = output<Partial<Spaceship>>();

  toggleShields() {
    this.change.emit({activeShields: !this.spaceship().activeShields})
  }

  toggleWeapons() {
    this.change.emit({activeWeapons: !this.spaceship().activeWeapons})
  }
}
