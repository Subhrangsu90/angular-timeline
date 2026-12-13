import { Component } from '@angular/core';

@Component({
  selector: 'my-clock',
  template: `{{ now | date: 'mediumTime' }}`,
})
export class ClockComponent {
  now = new Date();

  constructor() {
    setInterval(() => {
      this.now = new Date();
    }, 1000);
  }
}
