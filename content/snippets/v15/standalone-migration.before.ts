import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'app-greeting',
  template: '<p *ngIf="show">Hello</p>',
})
export class GreetingComponent {
  show = true;
}

@NgModule({
  imports: [CommonModule],
  declarations: [GreetingComponent],
  exports: [GreetingComponent],
})
export class SharedModule {}
