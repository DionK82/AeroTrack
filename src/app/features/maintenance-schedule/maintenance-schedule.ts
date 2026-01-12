export interface MaintenanceSchedule {
  schedule_id: number;
  asset_id: string;
  maintenance_type: string;
  status: string;
  flight_hours_since_last: number;
  flight_hours_limit: number;
  predictive_alert: string;
  scheduled_start_date: Date;
  scheduled_end_date: Date;
  assigned_team: string;
}
