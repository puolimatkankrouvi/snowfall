import { Component } from '@angular/core';
import { CanvasComponent } from './canvas/canvas.component';
import { SnowSettingsComponent } from './snow-settings/snow-settings.component';
import { SnowService } from './snow.service';

@Component({
    selector: 'snow-root',
    templateUrl: './snow-root.component.html',
    providers: [SnowService],
    imports: [CanvasComponent, SnowSettingsComponent]
})
export class SnowRootComponent {}
