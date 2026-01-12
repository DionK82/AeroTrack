import { Component } from '@angular/core';
import { RuxContainer } from '@astrouxds/angular';
import { AircraftStatusPaneComponent } from '../aircraft-status/aircraft-status-pane/aircraft-status-pane.component';
//import { FuelLogsPaneComponent } from '../fuel-logs/fuel-logs-pane/fuel-logs-pane.component';
//import { MaintenanceSchedulePaneComponent } from '../maintenance-schedule/maintenance-schedule-pane/maintenance-schedule-pane.component';

@Component({
  selector: 'app-dashboard',
  imports: [RuxContainer, AircraftStatusPaneComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
