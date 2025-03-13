import { computed, Service, signal } from '@angular/core';
import { Spaceship } from '../types/spaceship';
import { spaceships } from '../../../../api/db.json';
import { copyWithUpdate } from '../../common/utils/copy-with.utils';

@Service()
export class SpaceshipService {
  selectedSpaceshipId = signal<string>('');

  spaceships = signal<Spaceship[]>([]);

  spaceshipsCount = computed(() => this.spaceships().length);

  selectSpaceshipById(id: string) {
    this.selectedSpaceshipId.set(id);
  }

  getSpaceships(): Spaceship[] {
    const loadedSpaceships = spaceships as Spaceship[];
    this.spaceships.set(loadedSpaceships);

    return loadedSpaceships;
  }

  updateSpaceship(spaceship: Spaceship, changes: Partial<Spaceship>): Spaceship {
    const updatedSpaceship = {...spaceship, ...changes};
    this.spaceships.update((ships) => copyWithUpdate(ships, updatedSpaceship))

    return updatedSpaceship;
  }
}
