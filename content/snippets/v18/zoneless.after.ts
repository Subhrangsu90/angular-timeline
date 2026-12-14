// angular.json: "polyfills": []
import {
  Component,
  provideExperimentalZonelessChangeDetection,
  signal,
} from '@angular/core';
import {
  bootstrapApplication,
} from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  template: '{{ seconds() }}',
})
export class AppComponent {
  readonly seconds = signal(0);

  constructor() {
    // The signal itself tells Angular.
    setInterval(
      () => this.seconds.update((s) => s + 1),
      1000,
    );
  }
}

bootstrapApplication(AppComponent, {
  providers: [provideExperimentalZonelessChangeDetection()],
});
