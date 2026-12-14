import {
  bootstrapApplication,
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';

import { AppComponent } from './app.component';

// The page keeps the click. Angular runs it
// as soon as the button works.
bootstrapApplication(AppComponent, {
  providers: [provideClientHydration(withEventReplay())],
});
