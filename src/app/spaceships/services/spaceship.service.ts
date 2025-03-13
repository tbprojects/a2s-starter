import { computed, Service, signal } from '@angular/core';
import { Spaceship } from '../types/spaceship';
import { spaceships } from '../../../../api/db.json';
import { copyWithPush, copyWithUpdate } from '../../common/utils/copy-with.utils';
import { SpaceshipProduction } from '../types/spaceship-production';
import { interval, lastValueFrom, map, take, tap, toArray } from 'rxjs';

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

  produceSpaceships({type, count}: SpaceshipProduction): Promise<Spaceship[]> {
    const production$ = interval(1000).pipe(
      take(count),
      tap(() => {
        if (this.spaceshipsCount() === 10) {
          throw new Error('Hangar jest pełny!');
        }
      }),
      map(() => this.createSpaceship({type, health: 100, activeShields: true, activeWeapons: true})),
      toArray()
    );

    return lastValueFrom(production$);
  }

  createSpaceship(spaceship: Omit<Spaceship, 'id'>): Spaceship {
    const createdSpaceship = {id: Date.now().toString(), ...spaceship};
    this.spaceships.update((ships) => copyWithPush(ships, createdSpaceship));

    return createdSpaceship;
  }

  updateSpaceship(spaceship: Spaceship, changes: Partial<Spaceship>): Spaceship {
    const updatedSpaceship = {...spaceship, ...changes};
    this.spaceships.update((ships) => copyWithUpdate(ships, updatedSpaceship))

    return updatedSpaceship;
  }
}
