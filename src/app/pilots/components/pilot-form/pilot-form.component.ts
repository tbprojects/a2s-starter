import { Component, inject, input, linkedSignal } from '@angular/core';
import { Router } from '@angular/router';
import { debounce, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { NotificationService } from '../../../common/services/notification.service';
import { PilotService } from '../../services/pilot.service';
import { Pilot, PilotAttrs } from '../../types/pilot';
import { forbiddenName, titleCase } from '../../../common/utils/app.validators';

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

  pilot = input.required<Pilot>();

  pilotModel = linkedSignal<PilotAttrs>(() => this.pilot().attrs);

  form = form(this.pilotModel, (fieldPath) => {
    required(fieldPath.firstName, { message: 'Imię jest wymagane' });
    titleCase(fieldPath.firstName, { message: 'Podaj imię zaczynając wielką literą' });

    debounce(fieldPath.lastName, 500);
    required(fieldPath.lastName, { message: 'Nazwisko jest wymagane' });
    forbiddenName(fieldPath.lastName, { message: 'Podane nazwisko jest zakazane' });
  }, {
    submission: {
      action: async () => {
        const pilotData = this.pilotModel();
        console.log('Dane pilota:', pilotData);

        if (pilotData.id) {
          this.service.updatePilot(this.pilot(), pilotData).subscribe(() => {
            this.notificationService.info('Pilot został zaktualizowany!');
            this.close();
          });
        } else {
          const {id, ...payload} = pilotData;
          this.service.createPilot(payload).subscribe(() => {
            this.notificationService.info('Pilot został utworzony!');
            this.close();
          });
        }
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
