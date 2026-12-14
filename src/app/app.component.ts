import { Component } from '@angular/core';
import { I18nService, Lang } from './i18n.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  selectedCityId: string = 'santiago';
  readonly languages: Lang[] = ['es', 'en'];

  constructor(public i18n: I18nService) {}

  citySelected(cityId: string) {
    this.selectedCityId = cityId;
  }
}
