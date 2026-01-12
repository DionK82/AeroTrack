import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AircraftStatusPaneComponent } from './aircraft-status-pane.component';

describe('AircraftStatusPaneComponent', () => {
  let component: AircraftStatusPaneComponent;
  let fixture: ComponentFixture<AircraftStatusPaneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AircraftStatusPaneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AircraftStatusPaneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
