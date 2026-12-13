import { Component, output } from '@angular/core';

@Component({
  selector: 'app-rating',
  standalone: true,
  template: `<button (click)="rate(5)">Great</button>`,
})
export class RatingComponent {
  rated = output<number>();

  rate(stars: number) {
    this.rated.emit(stars);
  }
}
