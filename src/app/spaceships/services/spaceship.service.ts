import { computed, Service, signal } from '@angular/core';
import { Spaceship } from '../types/spaceship';
import { spaceships } from '../../../../api/db.json';

@Service()
export class SpaceshipService {
  spaceships = signal<Spaceship[]>([]);

  spaceshipsCount = computed(() => this.spaceships().length);

  getSpaceships(): Spaceship[] {
    const loadedSpaceships = spaceships as Spaceship[];
    this.spaceships.set(loadedSpaceships);

    return loadedSpaceships;
  }
}
