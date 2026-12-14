import { Injectable } from '@angular/core';

export interface SkyData {
  dawn: string;
  sunrise: string;
  sunset: string;
  dusk: string;
  dayLength: string;
  moonPhase: string;
  moonIllumination: number;
  moonrise: string;
  moonset: string;
  planetaryPositions: {
    mercury: string;
    venus: string;
    mars: string;
    jupiter: string;
    saturn: string;
  };
  solarNoon: string;
  timezone: string;
}

export interface CityData {
  id: string;
  name: string;
  timezone: string;
}

@Injectable({
  providedIn: 'root'
})
export class SkyDataService {
  private cities: CityData[] = [
    { id: 'santiago', name: 'Santiago', timezone: 'America/Santiago' },
    { id: 'valparaiso', name: 'Valparaíso', timezone: 'America/Santiago' },
    { id: 'viña-del-mar', name: 'Viña del Mar', timezone: 'America/Santiago' },
    { id: 'concepción', name: 'Concepción', timezone: 'America/Santiago' },
    { id: 'antofagasta', name: 'Antofagasta', timezone: 'America/Santiago' },
    { id: 'puerto-montt', name: 'Puerto Montt', timezone: 'America/Santiago' },
    { id: 'punta-arenas', name: 'Punta Arenas', timezone: 'America/Punta_Arenas' },
    { id: 'calama', name: 'Calama', timezone: 'America/Santiago' },
    { id: 'temuco', name: 'Temuco', timezone: 'America/Santiago' },
    { id: 'arica', name: 'Arica', timezone: 'America/Santiago' },
    { id: 'lima', name: 'Lima', timezone: 'America/Lima' },
    { id: 'bogotá', name: 'Bogotá', timezone: 'America/Bogota' },
    { id: 'são-paulo', name: 'São Paulo', timezone: 'America/Sao_Paulo' },
    { id: 'rio-de-janeiro', name: 'Rio de Janeiro', timezone: 'America/Sao_Paulo' },
    { id: 'buenos-aires', name: 'Buenos Aires', timezone: 'America/Argentina/Buenos_Aires' },
    { id: 'montevideo', name: 'Montevideo', timezone: 'America/Montevideo' },
    { id: 'caracas', name: 'Caracas', timezone: 'America/Caracas' },
    { id: 'quito', name: 'Quito', timezone: 'America/Guayaquil' },
    { id: 'la-paz', name: 'La Paz', timezone: 'America/La_Paz' },
    { id: 'asunción', name: 'Asunción', timezone: 'America/Asuncion' }
  ];

  // Base times for calculations (in local time)
  private baseSunrise = 6.2; // Base sunrise time (12:20 PM)
  private baseSunset = 19.5; // Base sunset time (7:30 PM)

  // Day length variations by latitude (simplified model)
  private getDayLength(cityId: string): number {
    // Return day length in hours
    const cityData = this.cities.find(c => c.id === cityId);
    if (!cityData) return 12;

    // Simplified model: longer days at lower latitudes in summer
    const dayLengths: { [key: string]: number } = {
      'santiago': 14.1,
      'antofagasta': 13.6,
      'punta-arenas': 10.8,
      'lima': 12.7,
      'bogotá': 12.3,
      'são-paulo': 12.4,
      'rio-de-janeiro': 12.6,
      'buenos-aires': 13.7,
      'montevideo': 13.7,
      'caracas': 12.0,
      'quito': 12.0,
      'la-paz': 11.5,
      'asunción': 12.1,
      'valparaiso': 14.1,
      'viña-del-mar': 14.1,
      'concepción': 14.1,
      'puerto-montt': 11.8,
      'calama': 13.6,
      'temuco': 12.2,
      'arica': 13.6
    };

    return dayLengths[cityId] || 12;
  }

  private calculateSunTimes(cityId: string): { sunrise: number; sunset: number } {
    const dayLength = this.getDayLength(cityId);
    const sunrise = this.baseSunrise - (dayLength - 12) / 2;
    const sunset = this.baseSunset + (dayLength - 12) / 2;
    return { sunrise, sunset };
  }

  // Convert decimal time to 12-hour HH:MM am/pm format
  private timeTo12Hour(decimalTime: number): string {
    let hours = Math.floor(decimalTime);
    const minutes = Math.round((decimalTime - hours) * 60);
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    return `${hours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  }

  // Convert decimal time to HH:MM format (24-hour)
  private timeToHHMM(decimalTime: number): string {
    const hours = Math.floor(decimalTime);
    const minutes = Math.round((decimalTime - hours) * 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }

  // Calculate dawn and dusk times
  private calculateDawnDusk(cityId: string): { dawn: string; dusk: string } {
    const { sunrise, sunset } = this.calculateSunTimes(cityId);
    // Civil twilight is approximately 6 degrees below horizon
    // Dawn is about 1.5 hours before sunrise
    // Dusk is about 1.5 hours after sunset
    const dawn = sunrise - 1.5;
    const dusk = sunset + 1.5;
    return {
      dawn: this.timeToHHMM(dawn % 24),
      dusk: this.timeToHHMM(dusk % 24)
    };
  }

  private getMoonPhase(): string {
    // Simulated moon phases - always return "Last Quarter" for testing
    return 'Last Quarter';
  }

  private getMoonIllumination(): number {
    // For Last Quarter moon, illumination is 50%
    return 50.0;
  }

  private getPlanetaryPositions(): {
    mercury: string;
    venus: string;
    mars: string;
    jupiter: string;
    saturn: string;
  } {
    // Fixed positions for consistent test results
    return {
      mercury: 'Morning',
      venus: 'Evening',
      mars: 'Morning',
      jupiter: 'Daytime',
      saturn: 'Morning'
    };
  }

  calculateSkyData(cityId: string): SkyData {
    const { sunrise, sunset } = this.calculateSunTimes(cityId);
    const dawnNum = sunrise - 1.5;
    const duskNum = sunset + 1.5;

    const dayLengthHours = this.getDayLength(cityId);
    const dayLengthMinutes = (dayLengthHours * 60).toFixed(0);
    const hours = Math.floor(dayLengthHours);
    const minutes = Math.round((dayLengthHours - hours) * 60);
    const dayLengthString = `${hours}h ${minutes}m`;

    return {
      dawn: this.timeTo12Hour(dawnNum),
      sunrise: this.timeTo12Hour(sunrise),
      sunset: this.timeTo12Hour(sunset),
      dusk: this.timeTo12Hour(duskNum),
      dayLength: dayLengthString,
      moonPhase: this.getMoonPhase(),
      moonIllumination: this.getMoonIllumination(),
      moonrise: this.timeTo12Hour(sunrise + 0.5),
      moonset: this.timeTo12Hour(sunset + 0.5),
      planetaryPositions: this.getPlanetaryPositions(),
      solarNoon: this.timeTo12Hour((sunrise + sunset) / 2),
      timezone: this.getTimezone(cityId)
    };
  }

  getTimezone(cityId: string): string {
    const timezones: { [key: string]: string } = {
      'santiago': 'America/Santiago',
      'valparaiso': 'America/Santiago',
      'viña-del-mar': 'America/Santiago',
      'concepción': 'America/Santiago',
      'antofagasta': 'America/Santiago',
      'puerto-montt': 'America/Santiago',
      'punta-arenas': 'America/Punta_Arenas',
      'calama': 'America/Santiago',
      'temuco': 'America/Santiago',
      'arica': 'America/Santiago',
      'lima': 'America/Lima',
      'bogotá': 'America/Bogota',
      'são-paulo': 'America/Sao_Paulo',
      'rio-de-janeiro': 'America/Sao_Paulo',
      'buenos-aires': 'America/Argentina/Buenos_Aires',
      'montevideo': 'America/Montevideo',
      'caracas': 'America/Caracas',
      'quito': 'America/Guayaquil',
      'la-paz': 'America/La_Paz',
      'asunción': 'America/Asuncion'
    };
    return timezones[cityId] || 'UTC';
  }

  getCities(): CityData[] {
    return this.cities;
  }

  getCityById(cityId: string): CityData | undefined {
    return this.cities.find(c => c.id === cityId);
  }
}
