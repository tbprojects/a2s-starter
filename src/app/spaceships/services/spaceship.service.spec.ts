import { TestBed } from '@angular/core/testing';

import { SpaceshipService } from './spaceship.service';
import { HttpClient } from '@angular/common/http';
import { SpaceshipType } from '../types/spaceship-type';
import { of } from 'rxjs';
import { Spaceship } from '../types/spaceship';

class HttpClientMock {
  get() {}
  post() {}
  patch() {}
  delete() {}
}

const viper: Spaceship = {
  id: '1',
  type: SpaceshipType.Viper,
  health: 100,
  activeWeapons: true,
  activeShields: true
};

const raptor: Spaceship = {
  id: '2',
  type: SpaceshipType.Raptor,
  health: 100,
  activeWeapons: true,
  activeShields: true
};

describe('SpaceshipService', () => {
  let service: SpaceshipService;
  let httpClient: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: HttpClient, useClass: HttpClientMock }]
    });
    service = TestBed.inject(SpaceshipService);
    httpClient = TestBed.inject(HttpClient);
    service.spaceshipsResource.set([viper]);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('spaceshipsResource', () => {
    it('should call getSpaceships with provided params', async () => {
      vi.spyOn(service, 'getSpaceships').mockResolvedValue([viper]);

      service.sort.set('id');
      service.page.set(1);
      service.perPage.set(3);

      await vi.waitUntil(() => !service.spaceshipsResource.isLoading());
      expect(service.getSpaceships).toHaveBeenCalledWith({ _sort: 'id', _start: 0, _end: 3 });
    });
  });

  describe('spaceshipsCount', () => {
    it('should return number of loaded spaceships', () => {
      expect(service.spaceshipsCount()).toBe(1);
    });
  });

  describe('selectedSpaceship', () => {
    it('should return spaceship when exists', () => {
      service.selectSpaceshipById('1');

      expect(service.selectedSpaceship()).toBe(viper);
    });

    it('should return null when does not exist', () => {
      service.selectSpaceshipById('99');

      expect(service.selectedSpaceship()).toBeNull();
    });
  });

  describe('getSpaceships', () => {
    it('should make get request', async () => {
      vi.spyOn(httpClient, 'get').mockReturnValue(of([raptor]));

      const spaceships = await service.getSpaceships();

      expect(httpClient.get).toHaveBeenCalledWith('/api/spaceships', { params: { _embed: 'pilots' } });
      expect(spaceships).toEqual([raptor]);
    });
  });

  describe('getSpaceship', () => {
    it('should make get request', async () => {
      vi.spyOn(httpClient, 'get').mockReturnValue(of(raptor));

      const spaceship = await service.getSpaceship('2');

      expect(httpClient.get).toHaveBeenCalledWith('/api/spaceships/2', { params: { _embed: 'pilots' } });
      expect(spaceship).toEqual(raptor);
    });
  });

  describe('produceSpaceships', () => {
    it('should call createSpaceship', async () => {
      vi.spyOn(service, 'createSpaceship').mockResolvedValue(raptor);

      const spaceships = await service.produceSpaceships({ type: SpaceshipType.Raptor, count: 2 });

      expect(service.createSpaceship).toHaveBeenCalledTimes(2);
      expect(spaceships).toEqual([raptor, raptor]);
    });
  });

  describe('createSpaceship', () => {
    it('should make post request', async () => {
      vi.spyOn(httpClient, 'post').mockReturnValue(of(raptor));

      const spaceship = await service.createSpaceship(raptor);

      expect(httpClient.post).toHaveBeenCalledWith('/api/spaceships', raptor);
      expect(spaceship).toEqual(raptor);
    });
  });

  describe('updateSpaceship', () => {
    it('should make put request', async () => {
      const changes = { health: 50 };
      const updatedViper = { ...viper, ...changes };
      vi.spyOn(httpClient, 'patch').mockReturnValue(of(updatedViper));
      vi.spyOn(service, 'getSpaceship').mockResolvedValue(updatedViper);

      const spaceship = await service.updateSpaceship(viper, changes);

      expect(httpClient.patch).toHaveBeenCalledWith('/api/spaceships/1', changes);
      expect(spaceship).toEqual(updatedViper);
    });
  });

  describe('deleteSpaceship', () => {
    it('should make delete request', async () => {
      vi.spyOn(httpClient, 'delete').mockReturnValue(of(true));

      const result = await service.deleteSpaceship('1');

      expect(httpClient.delete).toHaveBeenCalledWith('/api/spaceships/1');
      expect(result).toBeUndefined();
    });
  });
});
