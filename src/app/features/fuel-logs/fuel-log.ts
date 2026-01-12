export interface FuelLog {
  log_id: number;
  asset_id: string;
  flight_date: Date;
  departure_airport: string;
  arrival_airport: string;
  fuel_loaded_gallons: number;
  fuel_consumed_gallons: number;
  flight_duration_hours: number;
  fuel_efficiency_gph: number;
  cost_savings_insight: string;
}
