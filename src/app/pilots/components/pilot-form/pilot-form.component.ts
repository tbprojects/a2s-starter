import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { NotificationService } from '../../../common/services/notification.service';
import { PilotService } from '../../services/pilot.service';
import { PilotAttrs } from '../../types/pilot';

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

  pilotModel = signal<PilotAttrs>({
    id: '',
    firstName: '',
    lastName: '',
    infoUrl: '',
    imageUrl: '',
    description: '',
    active: true
  });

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
