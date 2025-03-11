import { DestroyRef, Directive, HostBinding, HostListener, inject, OnInit } from '@angular/core';
import { PilotService } from '../services/pilot.service';
import { PilotItemComponent } from '../components/pilot-item/pilot-item.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Directive({
  selector: 'app-pilot-item[selectable]',
})
export class PilotSelectableDirective implements OnInit {
  private service = inject(PilotService);
  private component = inject(PilotItemComponent);
  private destroyRef = inject(DestroyRef);

  @HostBinding('class.selected')
  selected: boolean = false;

  @HostBinding('title')
  message = 'Kliknij podwójnie aby zaznaczyć';

  ngOnInit() {
    this.service.selectedPilotId.pipe(
      takeUntilDestroyed(this.destroyRef),
      map((selectedPilotId) => selectedPilotId === this.component.pilot.id)
    ).subscribe(selected => this.selected = selected);
  }

  @HostListener('dblclick')
  toggleSelection() {
    this.service.selectPilotById(this.selected ? '' : this.component.pilot.id);
  }
}
