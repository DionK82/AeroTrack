import { Component, ElementRef, inject, input, Input, OnInit, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { MaintenanceSchedule } from '../maintenance-schedule';
import { AircraftDataService } from '../../../core/services/aircraft-data-service';
import {
  RuxDialog,
  RuxTable,
  RuxTableBody,
  RuxTableCell,
  RuxTableHeader,
  RuxTableHeaderCell,
  RuxTableHeaderRow,
  RuxTableRow,
} from '@astrouxds/angular';

@Component({
  selector: 'app-maintenance-schedule-pane',
  imports: [
    RuxTable,
    RuxTableBody,
    RuxTableCell,
    RuxTableHeader,
    RuxTableHeaderCell,
    RuxTableHeaderRow,
    RuxTableRow,
  ],
  templateUrl: './maintenance-schedule-pane.component.html',
  styleUrl: './maintenance-schedule-pane.component.css',
})
export class MaintenanceSchedulePaneComponent implements OnInit {
  @ViewChild('myDialog', { read: ElementRef }) myDialog!: ElementRef<RuxDialog>;
  aircraftDataService = inject(AircraftDataService);
  maintenanceSchedules: Observable<MaintenanceSchedule[]> = new Observable<[]>();
  maintenanceSchedule = input<MaintenanceSchedule | undefined>();

  ngOnInit(): void {
    this.maintenanceSchedules = this.aircraftDataService.getAllMaintenanceSchedules();
  }

  openDialog(): void {
    if (this.myDialog) {
      this.myDialog.nativeElement.message = 'Test';
      this.myDialog.nativeElement.open = true;
    }
  }

  closeDialog(): void {
    if (this.myDialog) {
      this.myDialog.nativeElement.open = false;
    }
  }
}
