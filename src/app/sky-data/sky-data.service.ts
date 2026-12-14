import { Injectable } from '@angular/core';
import * as SunCalc from 'suncalc';

export type Planet = 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn';
export type Visibility = 'morning' | 'evening' | 'daytime';

// Raw values; the page formats them for the chosen language.
// A missing time means the event doesn't happen that local day.
export interface SkyData {
  timezone: string;
  localDate: { year: number; month: number; day: number };
  dawn?: Date;
  sunrise?: Date;
  solarNoon?: Date;
  sunset?: Date;
  dusk?: Date;
  dayLengthMinutes?: number;
  moonPhaseIndex: number; // 0 = new moon ... 4 = full moon ... 7 = waning crescent
  moonIllumination: number; // percent
  moonrise?: Date;
  moonset?: Date;
  planetaryPositions: Record<Planet, Visibility>;
}

export interface CityData {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

@Injectable({
  providedIn: 'root'
})
export class SkyDataService {
  private cities: CityData[] = [
    { id: 'santiago', name: 'Santiago', latitude: -33.4489, longitude: -70.6693, timezone: 'America/Santiago' },
    { id: 'valparaiso', name: 'Valparaíso', latitude: -33.0472, longitude: -71.6127, timezone: 'America/Santiago' },
    { id: 'viña-del-mar', name: 'Viña del Mar', latitude: -33.0251, longitude: -71.5547, timezone: 'America/Santiago' },
    { id: 'concepción', name: 'Concepción', latitude: -36.8200, longitude: -73.0444, timezone: 'America/Santiago' },
    { id: 'antofagasta', name: 'Antofagasta', latitude: -23.6527, longitude: -70.3950, timezone: 'America/Santiago' },
    { id: 'puerto-montt', name: 'Puerto Montt', latitude: -41.4693, longitude: -72.9474, timezone: 'America/Santiago' },
    { id: 'punta-arenas', name: 'Punta Arenas', latitude: -53.0665, longitude: -70.8680, timezone: 'America/Punta_Arenas' },
    { id: 'calama', name: 'Calama', latitude: -22.4500, longitude: -68.9333, timezone: 'America/Santiago' },
    { id: 'temuco', name: 'Temuco', latitude: -38.7396, longitude: -72.5682, timezone: 'America/Santiago' },
    { id: 'arica', name: 'Arica', latitude: -18.4746, longitude: -70.2979, timezone: 'America/Santiago' },
    { id: 'lima', name: 'Lima', latitude: -12.0464, longitude: -77.0428, timezone: 'America/Lima' },
    { id: 'bogotá', name: 'Bogotá', latitude: 4.7110, longitude: -74.0721, timezone: 'America/Bogota' },
    { id: 'são-paulo', name: 'São Paulo', latitude: -23.5505, longitude: -46.6333, timezone: 'America/Sao_Paulo' },
    { id: 'rio-de-janeiro', name: 'Rio de Janeiro', latitude: -22.9068, longitude: -43.1729, timezone: 'America/Sao_Paulo' },
    { id: 'buenos-aires', name: 'Buenos Aires', latitude: -34.6037, longitude: -58.3816, timezone: 'America/Argentina/Buenos_Aires' },
    { id: 'montevideo', name: 'Montevideo', latitude: -34.9011, longitude: -56.1645, timezone: 'America/Montevideo' },
    { id: 'caracas', name: 'Caracas', latitude: 10.4806, longitude: -66.9036, timezone: 'America/Caracas' },
    { id: 'quito', name: 'Quito', latitude: -0.1807, longitude: -78.4678, timezone: 'America/Guayaquil' },
    { id: 'la-paz', name: 'La Paz', latitude: -16.5000, longitude: -68.1193, timezone: 'America/La_Paz' },
    { id: 'asunción', name: 'Asunción', latitude: -25.2630, longitude: -57.5759, timezone: 'America/Asuncion' }
  ];

  calculateSkyData(cityId: string, now: Date = new Date()): SkyData {
    const city = this.getCityById(cityId) ?? this.cities[0];
    const { latitude: lat, longitude: lon, timezone } = city;

    // The city's current calendar day, and that day's local midnight as an instant
    const { year, month, day } = this.localDateParts(now, timezone);
    const midnightGuess = Date.UTC(year, month - 1, day);
    const localMidnight = midnightGuess - this.tzOffsetMs(new Date(midnightGuess), timezone);

    // SunCalc picks the solar transit nearest the given instant, so ask around local solar noon
    const solarNoonGuess = new Date(Date.UTC(year, month - 1, day, 12) - (lon / 15) * HOUR_MS);
    const sun = SunCalc.getTimes(solarNoonGuess, lat, lon);

    const moon = SunCalc.getMoonIllumination(now);
    const { rise: moonrise, set: moonset } = this.moonTimes(localMidnight, lat, lon);

    const sunrise = this.valid(sun.sunrise);
    const sunset = this.valid(sun.sunset);

    return {
      timezone,
      localDate: { year, month, day },
      dawn: this.valid(sun.dawn),
      sunrise,
      solarNoon: this.valid(sun.solarNoon),
      sunset,
      dusk: this.valid(sun.dusk),
      dayLengthMinutes: sunrise && sunset
        ? Math.round((sunset.getTime() - sunrise.getTime()) / 60000)
        : undefined,
      // SunCalc phase: 0 = new, 0.25 = first quarter, 0.5 = full, 0.75 = last quarter
      moonPhaseIndex: Math.round(moon.phase * 8) % 8,
      moonIllumination: Math.round(moon.fraction * 100),
      moonrise,
      moonset,
      planetaryPositions: this.getPlanetaryPositions()
    };
  }

  getCities(): CityData[] {
    return this.cities;
  }

  getCityById(cityId: string): CityData | undefined {
    return this.cities.find(c => c.id === cityId);
  }

  getTimezone(cityId: string): string {
    return this.getCityById(cityId)?.timezone ?? 'UTC';
  }

  // First moonrise and moonset within the city's local day [midnight, midnight + 24h).
  // SunCalc.getMoonTimes works per UTC day, so check the UTC days that overlap it.
  private moonTimes(localMidnight: number, lat: number, lon: number): { rise?: Date; set?: Date } {
    const end = localMidnight + DAY_MS;
    const inDay = (d?: Date) => !!d && d.getTime() >= localMidnight && d.getTime() < end;
    const rises: Date[] = [];
    const sets: Date[] = [];
    for (let t = localMidnight - DAY_MS; t <= end; t += DAY_MS) {
      const times = SunCalc.getMoonTimes(new Date(t), lat, lon, true);
      if (inDay(times.rise)) rises.push(times.rise);
      if (inDay(times.set)) sets.push(times.set);
    }
    const first = (ds: Date[]) => ds.sort((a, b) => a.getTime() - b.getTime())[0];
    return { rise: first(rises), set: first(sets) };
  }

  // SunCalc returns an invalid Date when an event doesn't occur (e.g. no twilight end near the poles)
  private valid(date: Date | undefined): Date | undefined {
    return date && !isNaN(date.getTime()) ? date : undefined;
  }

  private localDateParts(date: Date, timeZone: string): { year: number; month: number; day: number } {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone, year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(date);
    const get = (type: string) => Number(parts.find(p => p.type === type)?.value);
    return { year: get('year'), month: get('month'), day: get('day') };
  }

  // How far the time zone's wall clock is ahead of UTC at the given instant
  private tzOffsetMs(date: Date, timeZone: string): number {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone, hourCycle: 'h23',
      year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric'
    }).formatToParts(date);
    const get = (type: string) => Number(parts.find(p => p.type === type)?.value);
    const wallClock = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
    return wallClock - Math.floor(date.getTime() / 1000) * 1000;
  }

  private getPlanetaryPositions(): Record<Planet, Visibility> {
    // Placeholder: SunCalc only covers the Sun and Moon
    return {
      mercury: 'morning',
      venus: 'evening',
      mars: 'morning',
      jupiter: 'daytime',
      saturn: 'morning'
    };
  }
}
