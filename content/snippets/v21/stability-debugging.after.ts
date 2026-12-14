import { provideStabilityDebugging } from '@angular/core';
import {
  bootstrapApplication,
} from '@angular/platform-browser';
import { App } from './app/app';

// Take it out again when you have found the problem.
bootstrapApplication(App, {
  providers: [provideStabilityDebugging()],
});
