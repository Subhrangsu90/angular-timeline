import {
  bootstrapApplication,
  provideClientHydration,
} from '@angular/platform-browser';

import { AppComponent } from './app.component';

// The user sees the page and clicks a button.
// Angular is still loading, so the click is lost.
bootstrapApplication(AppComponent, {
  providers: [provideClientHydration()],
});
