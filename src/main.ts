import { importProvidersFrom, provideZonelessChangeDetection } from '@angular/core';


import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { SnowModule } from 'src/app/snow/snow.module';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
    providers: [
      importProvidersFrom(BrowserModule, SnowModule),
      provideZonelessChangeDetection()
    ]
})
  .catch(err => console.error(err));
