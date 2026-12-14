// main.ts
import { enableProfiling } from '@angular/core';
import {
  bootstrapApplication,
} from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

// Before the app starts, so nothing is missed.
// In an open page: ng.enableProfiling() in the console.
enableProfiling();

bootstrapApplication(App, appConfig);
