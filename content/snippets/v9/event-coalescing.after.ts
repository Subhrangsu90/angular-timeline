import {
  platformBrowserDynamic,
} from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

// A click on a button inside a clickable card runs two
// listeners, but Angular now checks the page only once.
platformBrowserDynamic().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
});
