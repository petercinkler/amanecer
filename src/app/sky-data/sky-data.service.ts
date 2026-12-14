import { Injectable } from '@angular/core';
import {
  AstroTime, Body, Constellation, Elongation, Equator, Horizon, Illumination,
  MoonPhase, Observer, SearchAltitude, SearchHourAngle, SearchRiseSet
} from 'astronomy-engine';
import { CITIES, findCity } from '../cities';

export type Planet = 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn';

// 'nearSun' when the planet is too close to the Sun in the sky to be seen
export type Visibility = 'morning' | 'evening' | 'nearSun';

export interface PlanetPosition {
  visibility: Visibility;
  elongation: number;    // angle from the Sun, degrees
  constellation: { symbol: string; name: string }; // IAU abbreviation and Latin name, e.g. Sgr / Sagittarius
  altitude: number;      // degrees above the city's horizon right now (negative = below)
  azimuth: number;       // compass bearing, degrees (0 = north, 90 = east)
}

// Raw values; the page formats them for the chosen language.
// A missing time means the event doesn't happen that local day.
export interface SkyData {
  cityName: string;
  country: string;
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
  planetaryPositions: Record<Planet, PlanetPosition>;
}

const DAY_MS = 24 * 60 * 60 * 1000;

// Civil twilight: the Sun 6° below the horizon
const CIVIL_TWILIGHT_ALTITUDE = -6;

// Closer to the Sun than this, a planet is lost in the Sun's glare
const MIN_VISIBLE_ELONGATION = 15;

const PLANET_BODIES: Record<Planet, Body> = {
  mercury: Body.Mercury,
  venus: Body.Venus,
  mars: Body.Mars,
  jupiter: Body.Jupiter,
  saturn: Body.Saturn
};

@Injectable({
  providedIn: 'root'
})
export class SkyDataService {
  calculateSkyData(cityId: string, now: Date = new Date()): SkyData {
    const city = findCity(cityId) ?? CITIES[0];
    const { latitude, longitude, timezone } = city;
    const observer = new Observer(latitude, longitude, 0);

    // The city's current calendar day, and that day's local midnight as an instant
    const { year, month, day } = this.localDateParts(now, timezone);
    const midnightGuess = Date.UTC(year, month - 1, day);
    const start = new Date(midnightGuess - this.tzOffsetMs(new Date(midnightGuess), timezone));
    const end = start.getTime() + DAY_MS;

    // First event of each kind within the local day; undefined if there is none
    const inDay = (t: AstroTime | null) => (t && t.date.getTime() < end ? t.date : undefined);
    const riseSet = (body: Body, direction: 1 | -1) => inDay(SearchRiseSet(body, observer, direction, start, 1));

    const sunrise = riseSet(Body.Sun, 1);
    const sunset = riseSet(Body.Sun, -1);
    const solarNoon = inDay(SearchHourAngle(Body.Sun, observer, 0, start).time);

    return {
      cityName: city.name,
      country: city.country,
      timezone,
      localDate: { year, month, day },
      dawn: inDay(SearchAltitude(Body.Sun, observer, 1, start, 1, CIVIL_TWILIGHT_ALTITUDE)),
      sunrise,
      solarNoon,
      sunset,
      dusk: inDay(SearchAltitude(Body.Sun, observer, -1, start, 1, CIVIL_TWILIGHT_ALTITUDE)),
      dayLengthMinutes: sunrise && sunset && sunset > sunrise
        ? Math.round((sunset.getTime() - sunrise.getTime()) / 60000)
        : undefined,
      // MoonPhase: 0° = new, 90° = first quarter, 180° = full, 270° = last quarter
      moonPhaseIndex: Math.round(MoonPhase(now) / 45) % 8,
      moonIllumination: Math.round(Illumination(Body.Moon, now).phase_fraction * 100),
      moonrise: riseSet(Body.Moon, 1),
      moonset: riseSet(Body.Moon, -1),
      planetaryPositions: this.planetPositions(observer, now)
    };
  }

  private planetPositions(observer: Observer, now: Date): Record<Planet, PlanetPosition> {
    const result = {} as Record<Planet, PlanetPosition>;
    for (const [planet, body] of Object.entries(PLANET_BODIES) as [Planet, Body][]) {
      const elongation = Elongation(body, now);
      // Where it is among the stars (J2000), and where it is in this city's sky right now
      const j2000 = Equator(body, now, observer, false, true);
      const ofDate = Equator(body, now, observer, true, true);
      const horizon = Horizon(now, observer, ofDate.ra, ofDate.dec, 'normal');
      const constellation = Constellation(j2000.ra, j2000.dec);
      result[planet] = {
        visibility: elongation.elongation < MIN_VISIBLE_ELONGATION
          ? 'nearSun'
          : elongation.visibility as 'morning' | 'evening',
        elongation: Math.round(elongation.elongation),
        constellation: { symbol: constellation.symbol, name: constellation.name },
        altitude: Math.round(horizon.altitude),
        azimuth: Math.round(horizon.azimuth)
      };
    }
    return result;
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
}
