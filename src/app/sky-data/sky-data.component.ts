import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Planet, SkyData, SkyDataService } from './sky-data.service';
import { I18nService, UiKey } from '../i18n.service';

@Component({
  selector: 'app-sky-data',
  templateUrl: './sky-data.component.html',
  styleUrls: ['./sky-data.component.css']
})
export class SkyDataComponent implements OnInit, OnChanges {
  @Input() selectedCityId: string = 'santiago';
  skyData: SkyData | null = null;
  loading = false;
  error: UiKey | null = null;
  readonly planets: Planet[] = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'];

  constructor(private skyDataService: SkyDataService, public i18n: I18nService) {}

  ngOnInit() {
    this.loadSkyData();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedCityId']) {
      this.loadSkyData();
    }
  }

  loadSkyData() {
    this.loading = true;
    this.error = null;
    
    try {
      // Simulate API call delay
      setTimeout(() => {
        this.skyData = this.skyDataService.calculateSkyData(this.selectedCityId);
        this.loading = false;
      }, 300);
    } catch (e) {
      this.error = 'loadError';
      this.loading = false;
    }
  }

  refreshData() {
    this.loadSkyData();
  }

  // Times are shown in the city's own timezone
  time(date: Date | undefined): string {
    return this.skyData ? this.i18n.time(date, this.skyData.timezone) : '';
  }

  getPlanetaryEmoji(planet: string): string {
    const emojis: { [key: string]: string } = {
      mercury: '☿',
      venus: '♀',
      mars: '♂',
      jupiter: '♃',
      saturn: '♄'
    };
    return emojis[planet.toLowerCase()] || '🪐';
  }
}
