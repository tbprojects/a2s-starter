import { PilotAttrs } from '../../types/pilot';
import { Component, input, Service, signal } from '@angular/core';

type MockedSpaceship = { id: string, pilots: PilotAttrs[] | null }

@Component({ selector: 'app-spaceship-item', template: `spaceship #{{ spaceship().id }}` })
export class MockedSpaceshipItemComponent {
  spaceship = input.required<MockedSpaceship>();
}

@Service()
export class MockedSpaceshipService {
  selectedSpaceship = signal<MockedSpaceship | null>(null);
  selectSpaceshipById(id: string) {
    this.selectedSpaceship.set({ id, pilots: [] });
  }
  async getSpaceships() {
    return [];
  }
}
