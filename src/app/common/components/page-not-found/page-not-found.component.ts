import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, Subject, takeUntil, tap, timer } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page-not-found',
  imports: [],
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.scss'
})
export class PageNotFoundComponent {
  private time = 5;
  private router = inject(Router);
  private countdownCanceled = new Subject<void>();

  countdown = toSignal(
    timer(0, 1000).pipe(
      takeUntil(this.countdownCanceled),
      map((index) => this.time - index),
      tap((timeLeft) => timeLeft === 0 && this.router.navigateByUrl('/')),
    )
  );

  redirectionCanceled = toSignal(
    this.countdownCanceled.pipe(map(() => true)),
    {initialValue: false}
  );

  cancelRedirection() {
    this.countdownCanceled.next();
  }

}
