import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceSchedulePaneComponent } from './maintenance-schedule-pane.component';

describe('MaintenanceSchedulePaneComponent', () => {
  let component: MaintenanceSchedulePaneComponent;
  let fixture: ComponentFixture<MaintenanceSchedulePaneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenanceSchedulePaneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaintenanceSchedulePaneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
