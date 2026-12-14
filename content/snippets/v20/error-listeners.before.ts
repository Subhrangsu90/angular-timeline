// app.config.ts
import {
  ApplicationConfig,
  ErrorHandler,
} from '@angular/core';
import { ReportErrors } from './report-errors';

// An error in setTimeout() or in a promise may never
// reach ReportErrors.
export const appConfig: ApplicationConfig = {
  providers: [
    { provide: ErrorHandler, useClass: ReportErrors },
  ],
};
