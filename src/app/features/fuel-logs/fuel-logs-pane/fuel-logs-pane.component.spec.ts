import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuelLogsPaneComponent } from './fuel-logs-pane.component';

describe('FuelLogsPaneComponent', () => {
  let component: FuelLogsPaneComponent;
  let fixture: ComponentFixture<FuelLogsPaneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FuelLogsPaneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuelLogsPaneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
