import { Component, inject, output, signal } from '@angular/core';
import { form, FormField, FormRoot, required, min, max } from '@angular/forms/signals';
import { SpaceshipType } from '../../types/spaceship-type';
import { NotificationService } from '../../../common/services/notification.service';
import { SpaceshipProduction } from '../../types/spaceship-production';

@Component({
  selector: 'app-spaceship-production',
  imports: [FormField, FormRoot],
  templateUrl: './spaceship-production.component.html',
  styleUrl: './spaceship-production.component.scss'
})
export class SpaceshipProductionComponent {
  private notificationService = inject(NotificationService);

  produce = output<SpaceshipProduction>();

  spaceshipTypes = Object.values(SpaceshipType);

  productionModel = signal<SpaceshipProduction>({
    type: SpaceshipType.Viper,
    count: 1
  });

  form = form(this.productionModel, (fieldPath) => {
    required(fieldPath.type, { message: 'Typ statku jest wymagany' });
    required(fieldPath.count, { message: 'Ilość jest wymagana' });
    min(fieldPath.count, 1, { message: 'Minimalna ilość to 1' });
    max(fieldPath.count, 5, { message: 'Maksymalna ilość to 5' });
  }, {
    submission: {
      action: async () => {
        this.produce.emit(this.productionModel());
      },
      onInvalid: () => {
        this.form().markAsTouched();
        this.notificationService.error('Popraw dane w formularzu!');
      },
    }
  });
}
