import { Component, inject, input, Input, OnInit } from '@angular/core';
import { AircraftDataService } from '../../../core/services/aircraft-data-service';
import { FuelLog } from '../fuel-log';
import { Observable } from 'rxjs';
import {
  RuxTable,
  RuxTableBody,
  RuxTableCell,
  RuxTableHeader,
  RuxTableHeaderCell,
  RuxTableHeaderRow,
  RuxTableRow,
} from '@astrouxds/angular';

@Component({
  selector: 'app-fuel-logs-pane',
  imports: [
    RuxTable,
    RuxTableBody,
    RuxTableCell,
    RuxTableHeader,
    RuxTableHeaderCell,
    RuxTableHeaderRow,
    RuxTableRow,
  ],
  templateUrl: './fuel-logs-pane.component.html',
  styleUrl: './fuel-logs-pane.component.css',
})
export class FuelLogsPaneComponent implements OnInit {
  aircraftDataService = inject(AircraftDataService);
  fuelLogs: Observable<FuelLog[]> = new Observable<[]>();
  fuelLog = input<FuelLog | undefined>();

  ngOnInit(): void {
    this.fuelLogs = this.aircraftDataService.getAllFuelLogs();
  }
}
