import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PilotItemComponent } from './pilot-item.component';

describe('PilotItemComponent', () => {
  let component: PilotItemComponent;
  let fixture: ComponentFixture<PilotItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PilotItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PilotItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
