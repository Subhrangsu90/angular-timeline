import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-greeting',
  standalone: true,
  template: `{{ message() }}`,
})
export class GreetingComponent {
  name = input.required<string>();
  message = computed(() => `Hello, ${this.name()}!`);
}
