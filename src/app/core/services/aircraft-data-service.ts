import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AircraftStatus } from '../../features/aircraft-status/aircraft-status';
import { MaintenanceSchedule } from '../../features/maintenance-schedule/maintenance-schedule';
import { FuelLog } from '../../features/fuel-logs/fuel-log';

@Injectable({
  providedIn: 'root',
})
export class AircraftDataService {
  private apiUrl = '/mock-data/';
  fuelLog: FuelLog | undefined;
  maintenanceSchedule: MaintenanceSchedule | undefined;
  constructor(private http: HttpClient) {}

  getAllAircraftStatuses(): Observable<AircraftStatus[]> {
    return this.http.get<AircraftStatus[]>(this.apiUrl + 'aircraft-status.json');
  }

  getAllFuelLogs(): Observable<FuelLog[]> {
    return this.http.get<FuelLog[]>(this.apiUrl + 'fuel-log.json');
  }

  getAllMaintenanceSchedules(): Observable<MaintenanceSchedule[]> {
    return this.http.get<MaintenanceSchedule[]>(this.apiUrl + 'maintenance-schedule.json');
  }
}
