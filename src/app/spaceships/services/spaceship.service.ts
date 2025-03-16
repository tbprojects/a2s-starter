import { computed, inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Spaceship } from '../types/spaceship';
import { copyWithDelete, copyWithPush, copyWithUpdate } from '../../common/utils/copy-with.utils';
import { SpaceshipProduction } from '../types/spaceship-production';
import { interval, lastValueFrom, switchMap, take, tap, toArray } from 'rxjs';

@Service()
export class SpaceshipService {
  private httpClient = inject(HttpClient);

  selectedSpaceshipId = signal<string>('');

  spaceships = signal<Spaceship[]>([]);

  spaceshipsCount = computed(() => this.spaceships().length);

  selectedSpaceship = computed(() =>
    this.spaceships().find(spaceship => spaceship.id === this.selectedSpaceshipId()) ?? null
  );

  selectSpaceshipById(id: string) {
    this.selectedSpaceshipId.set(id);
  }

  async getSpaceships(): Promise<Spaceship[]> {
    const params = {_embed: 'pilots'};
    const loadedSpaceships = await lastValueFrom(this.httpClient.get<Spaceship[]>('/api/spaceships', {params}));
    this.spaceships.set(loadedSpaceships);

    return loadedSpaceships;
  }

  async getSpaceship(id: string): Promise<Spaceship> {
    const params = {_embed: 'pilots'};
    return lastValueFrom(this.httpClient.get<Spaceship>(`/api/spaceships/${id}`, {params}));
  }

  async produceSpaceships({type, count}: SpaceshipProduction): Promise<Spaceship[]> {
    const production$ = interval(1000).pipe(
      take(count),
      tap(() => {
        if (this.spaceshipsCount() === 10) {
          throw new Error('Hangar jest pełny!');
        }
      }),
      switchMap(() => this.createSpaceship({type, health: 100, activeShields: true, activeWeapons: true})),
      toArray()
    );

    return lastValueFrom(production$);
  }

  async createSpaceship(spaceship: Omit<Spaceship, 'id'>): Promise<Spaceship> {
    const createdSpaceship = await lastValueFrom(this.httpClient.post<Spaceship>(`/api/spaceships`, spaceship));
    this.spaceships.update((ships) => copyWithPush(ships, createdSpaceship));

    return createdSpaceship;
  }

  async updateSpaceship(spaceship: Spaceship, changes: Partial<Spaceship>): Promise<Spaceship> {
    const id = spaceship.id;
    await lastValueFrom(this.httpClient.patch<Spaceship>(`/api/spaceships/${id}`, changes));
    const updatedSpaceship = await this.getSpaceship(id);
    this.spaceships.update((ships) => copyWithUpdate(ships, updatedSpaceship))

    return updatedSpaceship;
  }

  async deleteSpaceship(id: string): Promise<void> {
    await lastValueFrom(this.httpClient.delete<void>(`/api/spaceships/${id}`));
    this.spaceships.update((ships) => copyWithDelete(ships, id));
  }
}
