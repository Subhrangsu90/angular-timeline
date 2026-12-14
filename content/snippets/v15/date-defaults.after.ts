import { DATE_PIPE_DEFAULT_OPTIONS } from '@angular/common';
import {
  bootstrapApplication,
} from '@angular/platform-browser';

import { AppComponent } from './app.component';

bootstrapApplication(AppComponent, {
  providers: [
    {
      provide: DATE_PIPE_DEFAULT_OPTIONS,
      useValue: { dateFormat: 'dd/MM/yyyy' },
    },
  ],
});

// In every template: {{ ordered | date }}
