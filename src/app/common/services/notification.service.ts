import { Service } from '@angular/core';
import Toastify from 'toastify-js';
import { Observable } from 'rxjs';

@Service()
export class NotificationService {
  info(text: string) {
    Toastify({ text, className: 'info' }).showToast();
  }

  error(text: string | Error) {
    if (text instanceof Error) {
      text = text.message;
    }
    Toastify({ text, className: 'error' }).showToast();
  }

  confirm(text: string): Promise<boolean> {
    return new Promise((resolve) => {
      this._confirm(
        text,
        () => {
          resolve(true);
        },
        () => {
          resolve(false);
        },
      );
    });
  }

  confirm$(text: string): Observable<boolean> {
    return new Observable((observer) => {
      this._confirm(
        text,
        () => {
          observer.next(true);
          observer.complete();
        },
        () => {
          observer.next(false);
          observer.complete();
        },
      );
    });
  }

  private _confirm(text: string, confirmFn: () => void, cancelFn: () => void) {
    const node = document.createElement('div');
    const toast = Toastify({
      node,
      duration: -1,
      position: 'center',
      gravity: 'bottom',
      className: 'confirm',
    });

    const confirmBtn = document.createElement('button');
    confirmBtn.innerText = 'Potwierdź';
    confirmBtn.addEventListener('click', () => {
      toast.hideToast();
      confirmFn();
    });

    const cancelBtn = document.createElement('button');
    cancelBtn.innerText = 'Anuluj';
    cancelBtn.addEventListener('click', () => {
      toast.hideToast();
      cancelFn();
    });

    node.appendChild(document.createTextNode(text));
    node.appendChild(confirmBtn);
    node.appendChild(cancelBtn);

    toast.showToast();
  }
}
