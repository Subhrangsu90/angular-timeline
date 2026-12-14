import {
  bootstrapApplication,
} from '@angular/platform-browser';

import { AppComponent } from './app.component';

// The page from the server is already on the screen.
// Angular removes it and builds all of it again.
bootstrapApplication(AppComponent);
