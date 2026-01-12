import { Component, inject, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { AircraftDataService } from '../../../core/services/aircraft-data-service';
import { AircraftStatus } from '../aircraft-status';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import {
  RuxContainer,
  RuxTabs,
  RuxTab,
  RuxTabPanels,
  RuxTabPanel,
  RuxTable,
  RuxTableHeader,
  RuxTableHeaderRow,
  RuxTableHeaderCell,
  RuxTableBody,
  RuxTableCell,
  RuxTableRow,
  RuxCard,
  RuxDatetime,
  RuxButton,
} from '@astrouxds/angular';
import { MaintenanceSchedule } from '../../maintenance-schedule/maintenance-schedule';
import { MaintenanceSchedulePaneComponent } from '../../maintenance-schedule/maintenance-schedule-pane/maintenance-schedule-pane.component';
import { FuelLog } from '../../fuel-logs/fuel-log';
import { FuelLogsPaneComponent } from '../../fuel-logs/fuel-logs-pane/fuel-logs-pane.component';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-aircraft-status-pane',
  imports: [
    AsyncPipe,
    RuxContainer,
    RuxTabs,
    RuxTab,
    RuxTabPanels,
    RuxTabPanel,
    RuxTable,
    RuxTableHeader,
    RuxTableHeaderRow,
    RuxTableHeaderCell,
    RuxTableBody,
    RuxTableCell,
    RuxTableRow,
    FuelLogsPaneComponent,
    MaintenanceSchedulePaneComponent,
    RuxCard,
    RuxDatetime,
    RuxButton,
  ],
  templateUrl: './aircraft-status-pane.component.html',
  styleUrl: './aircraft-status-pane.component.css',
})
export class AircraftStatusPaneComponent implements OnInit {
  aircraftDataService = inject(AircraftDataService);
  aircraftStatuses: Observable<AircraftStatus[]> = new Observable<[]>();
  maintenanceSchedule?: MaintenanceSchedule;
  maintenanceScheduleSignal = signal<MaintenanceSchedule | undefined>(undefined);
  fuelLogSignal = signal<FuelLog | undefined>(undefined);

  ngOnInit(): void {
    this.aircraftStatuses = this.aircraftDataService.getAllAircraftStatuses();
  }

  onAssetSelected(assetId: string) {
    this.getMaintenanceSchedule(assetId);
    this.getFuelLog(assetId);
  }

  getMaintenanceSchedule(assetId: string): void {
    this.aircraftDataService.getAllMaintenanceSchedules().subscribe((schedules) => {
      this.maintenanceScheduleSignal.set(
        schedules.find((schedule) => schedule.asset_id === assetId),
      );
    });
  }

  getFuelLog(assetId: string): void {
    this.aircraftDataService.getAllFuelLogs().subscribe((fuelLogs) => {
      this.fuelLogSignal.set(fuelLogs.find((log) => log.asset_id === assetId));
    });
  }
}
