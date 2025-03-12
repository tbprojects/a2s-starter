import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpaceshipItemComponent } from './spaceship-item.component';

describe('SpaceshipComponent', () => {
  let component: SpaceshipItemComponent;
  let fixture: ComponentFixture<SpaceshipItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpaceshipItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpaceshipItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
