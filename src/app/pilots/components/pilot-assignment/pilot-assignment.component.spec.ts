import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PilotAssignmentComponent } from './pilot-assignment.component';

describe('PilotAssignmentComponent', () => {
  let component: PilotAssignmentComponent;
  let fixture: ComponentFixture<PilotAssignmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PilotAssignmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PilotAssignmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
