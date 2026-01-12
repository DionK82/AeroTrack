import { AircraftComplianceStatus } from './aircraft-compliance-status';
import { AircraftTimeTracking } from './aircraft-time-tracking';

export interface AircraftStatus {
  asset_id: string;
  model: string;
  status: string;
  last_updated: Date;
  real_time_tracking: AircraftTimeTracking;
  compliance_status: AircraftComplianceStatus;
}
