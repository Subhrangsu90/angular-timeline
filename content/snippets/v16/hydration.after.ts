import {
  bootstrapApplication,
  provideClientHydration,
} from '@angular/platform-browser';

import { AppComponent } from './app.component';

// Angular keeps the page from the server
// and connects your components to it.
bootstrapApplication(AppComponent, {
  providers: [provideClientHydration()],
});
