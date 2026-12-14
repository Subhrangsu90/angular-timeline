import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-price',
  template: '{{ text }}',
})
export class Price implements OnChanges {
  @Input() amount = 0;
  text = '';

  ngOnChanges(changes: SimpleChanges<Price>) {
    // Angular knows that this is a number.
    if (changes.amount) {
      this.text = changes.amount.currentValue.toFixed(2);
    }
  }
}
