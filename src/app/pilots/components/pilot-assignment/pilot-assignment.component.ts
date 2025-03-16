import { Component, computed, inject } from '@angular/core';
import { PilotService } from '../../services/pilot.service';
import { SpaceshipService } from '../../../spaceships/services/spaceship.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { PilotItemComponent } from '../pilot-item/pilot-item.component';
import { SpaceshipItemComponent } from '../../../spaceships/components/spaceship-item/spaceship-item.component';
import { NotificationService } from '../../../common/services/notification.service';
import { lastValueFrom } from 'rxjs';
import { Pilot } from '../../types/pilot';

@Component({
  selector: 'app-pilot-assignment',
  imports: [PilotItemComponent, SpaceshipItemComponent],
  templateUrl: './pilot-assignment.component.html',
  styleUrl: './pilot-assignment.component.scss',
  host: { '[hidden]': '!assignmentVisible()' }
})
export class PilotAssignmentComponent {
  private spaceshipService = inject(SpaceshipService);
  private pilotService = inject(PilotService);
  private notificationService = inject(NotificationService);

  pilot = toSignal(this.pilotService.selectedPilot, {requireSync: true});

  spaceship = this.spaceshipService.selectedSpaceship;

  assignmentVisible = computed(() => this.spaceship() && (this.pilot() || this.spaceship()?.pilots?.length));

  async assign() {
    const pilot = this.pilot();
    const spaceship = this.spaceship();
    if (!pilot || !spaceship) {
      return;
    }

    await lastValueFrom(this.pilotService.updatePilot(pilot, {spaceshipId: spaceship.id}));
    await this.reloadData();
    this.deselectAll();

    this.notificationService.info('Pilot został przypisany do statku!');
  }

  async unassign() {
    const spaceship = this.spaceship();
    if (!spaceship || !spaceship.pilots?.length) {
      return;
    }

    const pilots = spaceship.pilots.map((pilotAttrs) => new Pilot(pilotAttrs));
    const updates = pilots.map((pilot) => lastValueFrom(this.pilotService.updatePilot(pilot, {spaceshipId: ''})));
    await Promise.all(updates);
    await this.reloadData();
    this.deselectAll();

    this.notificationService.info('Piloci opuścili statek!');
  }

  deselectAll() {
    this.pilotService.selectPilotById('');
    this.spaceshipService.selectSpaceshipById('');
  }

  private async reloadData() {
    await lastValueFrom(this.pilotService.getPilots());
    await this.spaceshipService.getSpaceships();
  }
}
