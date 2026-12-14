import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CitySelectorComponent } from './city-selector/city-selector.component';
import { SkyDataComponent } from './sky-data/sky-data.component';

@NgModule({
  declarations: [
    AppComponent,
    CitySelectorComponent,
    SkyDataComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
