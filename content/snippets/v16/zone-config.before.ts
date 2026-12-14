import {
  platformBrowserDynamic,
} from '@angular/platform-browser-dynamic';

import { AppModule } from './app.module';

// Only an app with an NgModule could set this.
platformBrowserDynamic().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
});
