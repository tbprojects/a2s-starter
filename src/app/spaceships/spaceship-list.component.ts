import { Component, inject, OnInit } from '@angular/core';
import { SpaceshipItemComponent } from './components/spaceship-item/spaceship-item.component';
import { SpaceshipService } from './services/spaceship.service';

@Component({
  selector: 'app-spaceship-list',
  imports: [SpaceshipItemComponent],
  templateUrl: './spaceship-list.component.html',
  styleUrl: './spaceship-list.component.scss'
})
export class SpaceshipListComponent implements OnInit {
  private service = inject(SpaceshipService);

  spaceships = this.service.spaceships;

  spaceshipsCount = this.service.spaceshipsCount;

  ngOnInit() {
    this.service.getSpaceships();
  }
}
