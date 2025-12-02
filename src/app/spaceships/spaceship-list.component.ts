import { Component, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { SpaceshipItemComponent } from './components/spaceship-item/spaceship-item.component';
import { SpaceshipService } from './services/spaceship.service';
import { Spaceship } from './types/spaceship';
import { NotificationService } from '../common/services/notification.service';
import { SpaceshipSelectableDirective } from './directives/spaceship-selectable.directive';
import { SpaceshipProductionComponent } from './components/spaceship-production/spaceship-production.component';
import { SpaceshipProduction } from './types/spaceship-production';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-spaceship-list',
  imports: [SpaceshipItemComponent, SpaceshipSelectableDirective, SpaceshipProductionComponent, RouterLink],
  templateUrl: './spaceship-list.component.html',
  styleUrl: './spaceship-list.component.scss'
})
export class SpaceshipListComponent {
  private service = inject(SpaceshipService);
  private notificationService = inject(NotificationService);

  sort = input.required<string, string>({transform: (v) => v ?? ''});

  page = input.required<number, string>({transform: (v) => numberAttribute(v, 1)});

  perPage = input.required<number, string>({transform: (v) => numberAttribute(v, 3)});

  altView = this.service.altView;

  spaceships = this.service.spaceships;

  spaceshipsCount = this.service.spaceshipsCount;

  status = this.service.status;

  producing = signal<boolean>(false);

  constructor() {
    effect(() => this.service.sort.set(this.sort()));
    effect(() => this.service.page.set(this.page()));
    effect(() => this.service.perPage.set(this.perPage()));
  }

  async updateSpaceship(spaceship: Spaceship, changes: Partial<Spaceship>) {
    await this.service.updateSpaceship(spaceship, changes);
    this.notificationService.info('Statek został zaktualizowany!');
  }

  async produceSpaceships(production: SpaceshipProduction) {
    this.producing.set(true);
    try {
      await this.service.produceSpaceships(production);
      this.notificationService.info('Statki zostały wyprodukowane!');
    } finally {
      this.producing.set(false)
    }
  }

  async deleteSpaceship(spaceship: Spaceship) {
    const confirmed = await this.notificationService.confirm('Czy na pewno chcesz usunąć statek?');
    if (confirmed) {
      await this.service.deleteSpaceship(spaceship.id);
      this.notificationService.info('Statek został usunięty!');
    }
  }
}
