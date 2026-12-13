import {
  platformBrowserDynamic,
} from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

// Angular no longer knows when something has changed,
// so your code has to start change detection itself.
platformBrowserDynamic().bootstrapModule(AppModule, {
  ngZone: 'noop',
});
