import { computed, effect, inject, Service, linkedSignal, resource, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Spaceship } from '../types/spaceship';
import { SpaceshipProduction } from '../types/spaceship-production';
import { interval, lastValueFrom, switchMap, take, tap, toArray } from 'rxjs';

@Service()
export class SpaceshipService {
  private httpClient = inject(HttpClient);

  sort = signal<string | null>(null);

  page = signal<number | null>(null);

  perPage = signal<number | null>(null);

  altView = signal<boolean>(window.localStorage?.getItem('altView') === 'true');

  constructor() {
    effect(() => window.localStorage?.setItem('altView', this.altView().toString()));
  }


  spaceshipsResource = resource({
    params: () => {
      const sort = this.sort();
      const page = this.page();
      const perPage = this.perPage();
      if (sort == null || page == null || perPage == null) {
        return undefined; // returned undefined does not trigger loader
      }
      return { sort, page, perPage };
    },
    loader: ({params}) => this.getSpaceships({
      _sort: params.sort,
      _start: Math.max(0, (params.page - 1) * params.perPage),
      _end: Math.max(0, params.page * params.perPage)
    }),
    defaultValue: []
  });

  spaceships = computed(() => this.spaceshipsResource.error() ? [] : this.spaceshipsResource.value());

  selectedSpaceshipId = linkedSignal({
    source: this.spaceships,
    computation: (spaceships, previous) => spaceships.find(({id}) => previous?.value === id)?.id ?? ''
  });

  status = this.spaceshipsResource.status;

  spaceshipsCount = computed(() => this.spaceships().length);

  selectedSpaceship = computed(() =>
    this.spaceships().find(spaceship => spaceship.id === this.selectedSpaceshipId()) ?? null
  );

  selectSpaceshipById(id: string) {
    this.selectedSpaceshipId.set(id);
  }

  reloadSpaceships() {
    this.spaceshipsResource.reload();
  }

  async getSpaceships(queryParams: {[s: string]: any} = {}): Promise<Spaceship[]> {
    const params = {_embed: 'pilots', ...queryParams};
    return await lastValueFrom(this.httpClient.get<Spaceship[]>('/api/spaceships', {params}));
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
    this.reloadSpaceships();

    return createdSpaceship;
  }

  async updateSpaceship(spaceship: Spaceship, changes: Partial<Spaceship>): Promise<Spaceship> {
    const id = spaceship.id;
    await lastValueFrom(this.httpClient.patch<Spaceship>(`/api/spaceships/${id}`, changes));
    const updatedSpaceship = await this.getSpaceship(id);
    this.reloadSpaceships();

    return updatedSpaceship;
  }

  async deleteSpaceship(id: string): Promise<void> {
    await lastValueFrom(this.httpClient.delete<void>(`/api/spaceships/${id}`));
    this.reloadSpaceships();
  }
}
