// angular.json: "polyfills": ["zone.js"]
import { Component } from '@angular/core';
import {
  bootstrapApplication,
} from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  template: '{{ seconds }}',
})
export class AppComponent {
  seconds = 0;

  constructor() {
    // Zone.js sees the timer and tells Angular
    // to check the whole app.
    setInterval(() => this.seconds++, 1000);
  }
}

bootstrapApplication(AppComponent);
