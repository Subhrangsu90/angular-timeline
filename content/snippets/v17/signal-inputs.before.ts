import { Component, Input, OnChanges } from '@angular/core';

@Component({
  selector: 'app-greeting',
  standalone: true,
  template: `{{ message }}`,
})
export class GreetingComponent implements OnChanges {
  @Input({ required: true }) name!: string;
  message = '';

  ngOnChanges() {
    this.message = `Hello, ${this.name}!`;
  }
}
