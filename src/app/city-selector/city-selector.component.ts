import { Component, Output, EventEmitter } from '@angular/core';
import { I18nService } from '../i18n.service';
import { City, CITIES } from '../cities';

@Component({
  selector: 'app-city-selector',
  templateUrl: './city-selector.component.html',
  styleUrls: ['./city-selector.component.css']
})
export class CitySelectorComponent {
  @Output() citySelected = new EventEmitter<string>();
  
  readonly chileCities: City[] = CITIES.filter(c => c.country === 'Chile');
  readonly otherCities: City[] = CITIES.filter(c => c.country !== 'Chile');

  constructor(public i18n: I18nService) {}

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
}
