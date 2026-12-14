import { mergeApplicationConfig } from '@angular/core';
import {
  bootstrapApplication,
} from '@angular/platform-browser';
import {
  provideServerRendering,
} from '@angular/platform-server';

import { AppComponent } from './app.component';
import { appConfig } from './app.config';

const serverConfig = mergeApplicationConfig(appConfig, {
  providers: [provideServerRendering()],
});

export default () =>
  bootstrapApplication(AppComponent, serverConfig);
