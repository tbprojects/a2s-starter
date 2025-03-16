import { Component, inject, OnInit } from '@angular/core';
import { PilotItemComponent } from './components/pilot-item/pilot-item.component';
import { PilotService } from './services/pilot.service';
import { AsyncPipe } from '@angular/common';
import { Pilot, PilotAttrs } from './types/pilot';
import { NotificationService } from '../common/services/notification.service';
import { filter, switchMap } from 'rxjs';
import { PilotSelectableDirective } from './directives/pilot-selectable.directive';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-pilot-list',
  imports: [PilotItemComponent, PilotSelectableDirective, AsyncPipe, RouterOutlet, RouterLink],
  templateUrl: './pilot-list.component.html',
  styleUrl: './pilot-list.component.scss'
})
export class PilotListComponent implements OnInit {
  private service = inject(PilotService);
  private notificationService = inject(NotificationService);

  pilots = this.service.pilots;

  pilotsCount = this.service.pilotsCount;

  ngOnInit() {
    this.service.getPilots().subscribe();
  }

  createPilot() {
    this.service.createPilot({
      firstName: 'Testowy',
      lastName: `Pilot ${Date.now()}`,
      description: 'Jest świetny!',
      infoUrl: '',
      imageUrl: '',
      active: true
    }).subscribe(() => this.notificationService.info('Pilot został utworzony!'));
  }

  updatePilot(pilot: Pilot, changes: Partial<PilotAttrs>) {
    this.service.updatePilot(pilot, changes)
      .subscribe(() => this.notificationService.info('Pilot został zaktualizowany!'));
  }

  deletePilot(pilot: Pilot) {
    this.notificationService.confirm$('Czy na pewno chcesz usunąć tego pilota?').pipe(
      filter(Boolean),
      switchMap(() => this.service.deletePilot(pilot.id))
    ).subscribe(() => this.notificationService.info('Pilot został usunięty!'));
  }
}
