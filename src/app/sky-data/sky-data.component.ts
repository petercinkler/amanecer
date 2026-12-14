import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SkyDataService } from './sky-data.service';

interface SkyData {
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

@Component({
  selector: 'app-sky-data',
  templateUrl: './sky-data.component.html',
  styleUrls: ['./sky-data.component.css']
})
export class SkyDataComponent implements OnInit, OnChanges {
  @Input() selectedCityId: string = 'santiago';
  skyData: SkyData | null = null;
  loading = false;
  error: string | null = null;

  constructor(private skyDataService: SkyDataService) {}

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
      this.error = 'Failed to load astronomical data';
      this.loading = false;
    }
  }

  refreshData() {
    this.loadSkyData();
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
