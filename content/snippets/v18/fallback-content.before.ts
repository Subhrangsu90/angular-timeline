import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [NgIf],
  template: `
    <ng-content select="h2" />
    <h2 *ngIf="!hasTitle">No title</h2>
  `,
})
export class CardComponent {
  // The parent must say if it brings a title.
  @Input() hasTitle = false;
}
