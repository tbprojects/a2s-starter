import { Component, inject, OnInit } from '@angular/core';
import { SpaceshipItemComponent } from './components/spaceship-item/spaceship-item.component';
import { SpaceshipService } from './services/spaceship.service';
import { Spaceship } from './types/spaceship';
import { NotificationService } from '../common/services/notification.service';
import { SpaceshipSelectableDirective } from './directives/spaceship-selectable.directive';
import { SpaceshipProductionComponent } from './components/spaceship-production/spaceship-production.component';
import { SpaceshipProduction } from './types/spaceship-production';

@Component({
  selector: 'app-spaceship-list',
  imports: [SpaceshipItemComponent, SpaceshipSelectableDirective, SpaceshipProductionComponent],
  templateUrl: './spaceship-list.component.html',
  styleUrl: './spaceship-list.component.scss'
})
export class SpaceshipListComponent implements OnInit {
  private service = inject(SpaceshipService);
  private notificationService = inject(NotificationService);

  spaceships = this.service.spaceships;

  spaceshipsCount = this.service.spaceshipsCount;

  ngOnInit() {
    this.service.getSpaceships();
  }

  updateSpaceship(spaceship: Spaceship, changes: Partial<Spaceship>) {
    this.service.updateSpaceship(spaceship, changes);
    this.notificationService.info('Statek został zaktualizowany!');
  }

  produceSpaceships(production: SpaceshipProduction) {
    console.log(production);
  }
}
