import { ErrorHandler, inject, Injectable } from '@angular/core';
import { NotificationService } from './notification.service';

@Injectable()
export class AppErrorHandler implements ErrorHandler {
  private notificationService = inject(NotificationService);

  handleError(error: Error): void {
    this.notificationService.error(error.message);
    console.error(error);
  }
}
