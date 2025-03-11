import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpaceshipListComponent } from './spaceship-list.component';

describe('SpaceshipListComponent', () => {
  let component: SpaceshipListComponent;
  let fixture: ComponentFixture<SpaceshipListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpaceshipListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpaceshipListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
