import { CommonModule, NgIf } from '@angular/common';
import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'app-greeting',
  template: '<p *ngIf="show">Hello</p>',
  standalone: true,
  imports: [NgIf],
})
export class GreetingComponent {
  show = true;
}

@NgModule({
  imports: [CommonModule, GreetingComponent],
  exports: [GreetingComponent],
})
export class SharedModule {}
