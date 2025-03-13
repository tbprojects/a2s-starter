import { Component, input, output } from '@angular/core';
import { Spaceship } from '../../types/spaceship';
import { SpaceshipType } from '../../types/spaceship-type';
import { SpaceshipImagePipe } from '../../pipes/spaceship-image.pipe';

@Component({
  selector: 'app-spaceship-item',
  imports: [SpaceshipImagePipe],
  templateUrl: './spaceship-item.component.html',
  styleUrl: './spaceship-item.component.scss'
})
export class SpaceshipItemComponent {
  SpaceshipType = SpaceshipType;
  spaceship = input.required<Spaceship>();
  change = output<Partial<Spaceship>>();
  delete = output<void>();

  toggleShields() {
    this.change.emit({activeShields: !this.spaceship().activeShields})
  }

  toggleWeapons() {
    this.change.emit({activeWeapons: !this.spaceship().activeWeapons})
  }

  callDelete() {
    this.delete.emit();
  }
}
