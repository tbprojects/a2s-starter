import { Component, inject, linkedSignal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { NotificationService } from '../../../common/services/notification.service';
import { PilotService } from '../../services/pilot.service';
import { Pilot, PilotAttrs } from '../../types/pilot';
import { map, of, switchMap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-pilot-form',
  imports: [FormField, FormRoot],
  templateUrl: './pilot-form.component.html',
  styleUrl: './pilot-form.component.scss'
})
export class PilotFormComponent {
  private router = inject(Router);
  private service = inject(PilotService);
  private notificationService = inject(NotificationService);
  private route = inject(ActivatedRoute);

  pilot = toSignal(
    this.route.params.pipe(
      map((params) => params['id']),
      switchMap((id) => id === 'new' ? of(new Pilot()) : this.service.getPilot(id))
    )
  , {initialValue: new Pilot()});

  pilotModel = linkedSignal<PilotAttrs>(() => this.pilot().attrs);

  form = form(this.pilotModel, (fieldPath) => {
    required(fieldPath.firstName, { message: 'Imię jest wymagane' });
    required(fieldPath.lastName, { message: 'Nazwisko jest wymagane' });
  }, {
    submission: {
      action: async () => {
        const pilotData = this.pilotModel();
        console.log('Dane pilota:', pilotData);

        this.close();
      },
      onInvalid: () => {
        this.form().markAsTouched();
        this.notificationService.error('Popraw dane w formularzu!');
      },
    }
  });

  close() {
    this.router.navigateByUrl('/pilots');
  }
}
