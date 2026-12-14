import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <ng-content select="h2">
      <h2>No title</h2>
    </ng-content>
  `,
})
export class CardComponent {}
