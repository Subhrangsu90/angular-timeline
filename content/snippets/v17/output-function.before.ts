import {
  Component,
  EventEmitter,
  Output,
} from '@angular/core';

@Component({
  selector: 'app-rating',
  standalone: true,
  template: `<button (click)="rate(5)">Great</button>`,
})
export class RatingComponent {
  @Output() rated = new EventEmitter<number>();

  rate(stars: number) {
    this.rated.emit(stars);
  }
}
