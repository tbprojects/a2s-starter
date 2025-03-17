import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpaceshipProductionComponent } from './spaceship-production.component';
import { ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { NotificationService } from '../../../common/services/notification.service';
import { SpaceshipType } from '../../types/spaceship-type';

class NotificationServiceMock {
  error() {}
}

describe('SpaceshipProductionComponent', () => {
  let component: SpaceshipProductionComponent;
  let notificationService: NotificationService;
  let fixture: ComponentFixture<SpaceshipProductionComponent>;

  const fillCountInput = (count: number) => {
    const countInput = fixture.debugElement.query(By.css('input[type=number]'));
    countInput.nativeElement.value = count;
    countInput.nativeElement.dispatchEvent(new Event('input'));
  };

  const selectTypeByIndex = (index: number) => {
    const typeInput = fixture.debugElement.queryAll(By.css('input[type=radio]'))[index];
    typeInput.nativeElement.click();
  };

  const clickSubmitButton = () => {
    const submitButton = fixture.debugElement.query(By.css('button[type=submit]'));
    submitButton.nativeElement.click();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpaceshipProductionComponent, ReactiveFormsModule],
      providers: [{ provide: NotificationService, useClass: NotificationServiceMock }]
    })
      .compileComponents();

    fixture = TestBed.createComponent(SpaceshipProductionComponent);
    notificationService = TestBed.inject(NotificationService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display error message when form is invalid', () => {
    vi.spyOn(notificationService, 'error');
    vi.spyOn(component.produce, 'emit');

    fillCountInput(0);
    clickSubmitButton();
    fixture.detectChanges();

    expect(notificationService.error).toHaveBeenCalled();
    expect(component.form().touched).toBeTruthy();
    expect(component.produce.emit).not.toHaveBeenCalled();
  });

  it('should emit produce event when form is valid', () => {
    vi.spyOn(component.produce, 'emit');

    fillCountInput(2);
    selectTypeByIndex(1);
    clickSubmitButton();
    fixture.detectChanges();

    expect(component.produce.emit).toHaveBeenCalledWith({ count: 2, type: SpaceshipType.Raptor });
  });
});
