import { Component } from '@angular/core';
import { SnowRootComponent } from './snow/snow-root.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.less',
    imports: [SnowRootComponent]
})
export class AppComponent {
  title = 'snowfall';
}
