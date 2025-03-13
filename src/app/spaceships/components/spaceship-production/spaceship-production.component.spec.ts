import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpaceshipProductionComponent } from './spaceship-production.component';

describe('SpaceshipProductionComponent', () => {
  let component: SpaceshipProductionComponent;
  let fixture: ComponentFixture<SpaceshipProductionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpaceshipProductionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpaceshipProductionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
