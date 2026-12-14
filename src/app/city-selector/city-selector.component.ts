import { Component, Output, EventEmitter } from '@angular/core';

interface City {
  id: string;
  name: string;
  country: string;
  region: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

interface ChileCities extends City {
  isChile: boolean;
}

@Component({
  selector: 'app-city-selector',
  templateUrl: './city-selector.component.html',
  styleUrls: ['./city-selector.component.css']
})
export class CitySelectorComponent {
  @Output() citySelected = new EventEmitter<string>();
  
  chileCities: ChileCities[] = [
    { id: 'santiago', name: 'Santiago', country: 'Chile', region: 'Central', latitude: -33.4489, longitude: -70.6693, timezone: 'America/Santiago', isChile: true },
    { id: 'valparaiso', name: 'Valparaíso', country: 'Chile', region: 'Central', latitude: -33.0472, longitude: -71.6127, timezone: 'America/Santiago', isChile: true },
    { id: 'viña-del-mar', name: 'Viña del Mar', country: 'Chile', region: 'Central', latitude: -33.0251, longitude: -71.5547, timezone: 'America/Santiago', isChile: true },
    { id: 'concepción', name: 'Concepción', country: 'Chile', region: 'South', latitude: -36.8200, longitude: -73.0444, timezone: 'America/Santiago', isChile: true },
    { id: 'antofagasta', name: 'Antofagasta', country: 'Chile', region: 'North', latitude: -23.6527, longitude: -70.3950, timezone: 'America/Santiago', isChile: true },
    { id: 'puerto-montt', name: 'Puerto Montt', country: 'Chile', region: 'South', latitude: -41.4693, longitude: -72.9474, timezone: 'America/Santiago', isChile: true },
    { id: 'punta-arenas', name: 'Punta Arenas', country: 'Chile', region: 'South', latitude: -53.0665, longitude: -70.8680, timezone: 'America/Punta_Arenas', isChile: true },
    { id: 'calama', name: 'Calama', country: 'Chile', region: 'North', latitude: -22.4500, longitude: -68.9333, timezone: 'America/Santiago', isChile: true },
    { id: 'temuco', name: 'Temuco', country: 'Chile', region: 'South', latitude: -38.7396, longitude: -72.5682, timezone: 'America/Santiago', isChile: true },
    { id: 'arica', name: 'Arica', country: 'Chile', region: 'North', latitude: -18.4746, longitude: -70.2979, timezone: 'America/Santiago', isChile: true }
  ];

  otherCities: City[] = [
    { id: 'lima', name: 'Lima', country: 'Peru', region: 'South', latitude: -12.0464, longitude: -77.0428, timezone: 'America/Lima' },
    { id: 'bogotá', name: 'Bogotá', country: 'Colombia', region: 'North', latitude: 4.7110, longitude: -74.0721, timezone: 'America/Bogota' },
    { id: 'são-paulo', name: 'São Paulo', country: 'Brazil', region: 'South', latitude: -23.5505, longitude: -46.6333, timezone: 'America/Sao_Paulo' },
    { id: 'rio-de-janeiro', name: 'Rio de Janeiro', country: 'Brazil', region: 'South', latitude: -22.9068, longitude: -43.1729, timezone: 'America/Sao_Paulo' },
    { id: 'buenos-aires', name: 'Buenos Aires', country: 'Argentina', region: 'South', latitude: -34.6037, longitude: -58.3816, timezone: 'America/Argentina/Buenos_Aires' },
    { id: 'montevideo', name: 'Montevideo', country: 'Uruguay', region: 'South', latitude: -34.9011, longitude: -56.1645, timezone: 'America/Montevideo' },
    { id: 'caracas', name: 'Caracas', country: 'Venezuela', region: 'North', latitude: 10.4806, longitude: -66.9036, timezone: 'America/Caracas' },
    { id: 'quito', name: 'Quito', country: 'Ecuador', region: 'West', latitude: -0.1807, longitude: -78.4678, timezone: 'America/Guayaquil' },
    { id: 'la-paz', name: 'La Paz', country: 'Bolivia', region: 'West', latitude: -16.5000, longitude: -68.1193, timezone: 'America/La_Paz' },
    { id: 'asunción', name: 'Asunción', country: 'Paraguay', region: 'South', latitude: -25.2630, longitude: -57.5759, timezone: 'America/Asuncion' }
  ];

  // Default to Santiago, so start on the Chile tab
  chileSelected = true;
  selectedCity: City | null = this.chileCities[0];

  selectChile() {
    this.chileSelected = true;
    this.selectCity(this.chileCities[0].id);
  }

  selectOther() {
    this.chileSelected = false;
    this.selectCity(this.otherCities[0].id);
  }

  selectCity(cityId: string) {
    const cities: City[] = this.chileSelected ? this.chileCities : this.otherCities;
    const city = cities.find(c => c.id === cityId);
    if (city) {
      this.selectedCity = city;
      this.citySelected.emit(cityId);
    }
  }

  // Negative latitude is south, negative longitude is west
  formatCoordinates(city: City): string {
    const lat = `${Math.abs(city.latitude).toFixed(2)}° ${city.latitude < 0 ? 'S' : 'N'}`;
    const lon = `${Math.abs(city.longitude).toFixed(2)}° ${city.longitude < 0 ? 'W' : 'E'}`;
    return `Lat: ${lat}, Lon: ${lon}`;
  }

  getRegionName(region: string): string {
    return region.charAt(0).toUpperCase() + region.slice(1);
  }

  getSelectedCityInfo(): string {
    if (!this.selectedCity) return '';
    return `${this.selectedCity.name}, ${this.selectedCity.country} (${this.getRegionName(this.selectedCity.region)})`;
  }
}
