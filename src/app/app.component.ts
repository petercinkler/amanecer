import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Astronomical Sky - South America City Selector';
  selectedCityId: string = 'santiago';

  citySelected(cityId: string) {
    this.selectedCityId = cityId;
  }
}
