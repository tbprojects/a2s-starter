import { computed, Directive, inject } from '@angular/core';
import { SpaceshipItemComponent } from '../components/spaceship-item/spaceship-item.component';
import { SpaceshipService } from '../services/spaceship.service';

@Directive({
  selector: 'app-spaceship-item[selectable]',
  host: {
    '[class.selected]': 'selected()',
    '(dblclick)': 'toggleSelection()',
    'title': 'Kliknij podwójnie aby zaznaczyć'
  }
})
export class SpaceshipSelectableDirective {
  private service = inject(SpaceshipService);
  private component = inject(SpaceshipItemComponent);

  selected = computed(() => this.service.selectedSpaceshipId() === this.component.spaceship().id)

  toggleSelection() {
    this.service.selectSpaceshipById(this.selected() ? '' : this.component.spaceship().id);
  }
}
