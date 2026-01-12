// src/app/services/aircraft-tracking.service.ts

import { inject, Injectable, OnInit } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { AircraftStatus } from './aircraft-status';
import { AircraftTimeTracking } from './aircraft-time-tracking';
import { AircraftDataService } from '../../core/services/aircraft-data-service';

// --- Configuration ---
// Generate new data every 2 minutes (120000 milliseconds)
const UPDATE_INTERVAL_MS = 120000;

// Initial Mock Data (Denver Airport vicinity)
const INITIAL_TRACKING: AircraftTimeTracking = {
  latitude: 39.8561,
  longitude: -104.6737,
  altitude_ft: 30000,
  speed_knots: 450,
  heading_deg: 90,
  flight_phase: 'Descent',
};

// ---------------------

@Injectable({
  providedIn: 'root',
})
export class AircraftTrackingGenerator {
  aircraftDataService = inject(AircraftDataService);

  private aircraftStatuses: AircraftStatus[] = [];
  //private aircraftStatuses: BehaviorSubject<AircraftStatus>[] = [];

  // BehaviorSubject holds the current state and emits it to new subscribers
  //private aircraftSubject = new BehaviorSubject<AircraftStatus>(INITIAL_AIRCRAFT_DATA);

  // Public observable for components to subscribe to
  //public AircraftStatus$: Observable<AircraftStatus> = this.aircraftSubject.asObservable();

  private intervalId: any;

  constructor() {
    console.log('Generator started tracking');
    this.aircraftDataService.getAllAircraftStatuses().subscribe({
      next: (data) => {
        // Assign the received aircraftStatuses (the result) to aircraftStatuses array
        this.aircraftStatuses = data;
        data.forEach((aircraftStatus) => {
          this.startTrackingSimulation(aircraftStatus);
        });
      },
      error: (err) => {
        console.error('Error fetching aircraftStatuses:', err);
      },
      complete: () => {
        console.log('Observable completed');
      },
    });
  }

  /**
   * Starts the interval to generate and emit new tracking data.
   */
  private startTrackingSimulation(aircraftStatus: AircraftStatus): void {
    console.log(
      `Starting aircraft tracking simulation. Updating every ${UPDATE_INTERVAL_MS / 60000} minutes.`,
    );

    // Immediately generate the first update after initialization
    //this.generateNewTrackingData();

    // Set up the interval for continuous updates
    this.intervalId = setInterval(() => {
      this.generateNewTrackingData(aircraftStatus);
    }, UPDATE_INTERVAL_MS);
  }

  /**
   * Generates new tracking data based on the previous state.
   */
  private generateNewTrackingData(aircraftStatus: AircraftStatus): void {
    // const currentData = this.aircraftSubject.getValue();
    // const currentTracking = currentData.real_time_tracking;
    const currentTracking = aircraftStatus.real_time_tracking;

    // --- Logic to simulate movement and changes ---

    const newTracking: AircraftTimeTracking = {
      // Small random change in lat/lon to simulate flight path
      latitude: this.updateCoordinate(currentTracking.latitude, 0.05),
      longitude: this.updateCoordinate(currentTracking.longitude, 0.05),

      // Altitude simulates descent/climb depending on phase
      altitude_ft: this.updateAltitude(currentTracking),

      // Speed has a small random variance
      speed_knots: this.randomizeValue(currentTracking.speed_knots, 10, 350, 500),

      // Heading changes slightly
      heading_deg: this.randomizeValue(currentTracking.heading_deg, 5, 0, 359),

      // Simple phase transition logic
      flight_phase: this.determineNextPhase(currentTracking),
    };

    const newAircraftStatus: AircraftStatus = {
      ...aircraftStatus,
      real_time_tracking: newTracking,
    };

    // Emit the new data to all subscribers
    //this.aircraftSubject.next(newAircraftStatus);

    // Optional: Log the new data
    // console.log(
    //   `[${new Date().toLocaleTimeString()}] Data Update: ${newTracking.flight_phase} at ${newTracking.altitude_ft} ft.`,
    // );

    console.log(newAircraftStatus);
  }

  // --- Helper Functions for Simulation ---

  private updateCoordinate(current: number, variance: number): number {
    // Adds a random value between -variance and +variance
    return current + (Math.random() * variance * 2 - variance);
  }

  private randomizeValue(current: number, maxDelta: number, min: number, max: number): number {
    const delta = Math.random() * maxDelta * 2 - maxDelta;
    let newValue = current + delta;
    return Math.max(min, Math.min(max, newValue));
  }

  private updateAltitude(current: AircraftTimeTracking): number {
    let alt = current.altitude_ft;
    const rate = 500; // ft/update

    switch (current.flight_phase) {
      case 'Climb':
        alt += rate;
        break;
      case 'Descent':
        alt -= rate;
        break;
      case 'Cruise':
        // Small variance in altitude during cruise
        alt = this.randomizeValue(alt, 100, alt - 100, alt + 100);
        break;
    }
    return Math.max(0, alt); // Altitude cannot be negative
  }

  private determineNextPhase(current: AircraftTimeTracking): AircraftTimeTracking['flight_phase'] {
    switch (current.flight_phase) {
      case 'Descent':
        return current.altitude_ft < 10000 ? 'Landing' : 'Descent';
      case 'Climb':
        return current.altitude_ft >= 30000 ? 'Cruise' : 'Climb';
      case 'Landing':
        return current.altitude_ft <= 500 ? 'Taxi' : 'Landing';
      case 'Taxi':
        // After landing, stay on taxi phase
        return 'Taxi';
      default: // Cruise
        return 'Cruise';
    }
  }

  /**
   * Cleans up the interval when the service is destroyed (though services rarely are).
   */
  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
