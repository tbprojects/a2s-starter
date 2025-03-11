import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Pilot, PilotAttrs } from '../../types/pilot';


@Component({
  selector: 'app-pilot-item',
  imports: [],
  templateUrl: './pilot-item.component.html',
  styleUrl: './pilot-item.component.scss'
})
export class PilotItemComponent {
  @Input({required: true}) pilot!: Pilot;
  @Output() change = new EventEmitter<Partial<PilotAttrs>>();
  @Output() delete = new EventEmitter<void>();

  get pilotImageUrl() {
    return this.pilot.attrs.imageUrl || '/assets/unknown-pilot.png';
  }

  toggleActive() {
    this.change.emit({active: !this.pilot.attrs.active});
  }

  callDelete() {
    this.delete.emit();
  }
}
