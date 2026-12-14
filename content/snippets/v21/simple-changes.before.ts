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

  ngOnChanges(changes: SimpleChanges) {
    const change = changes['amount'];
    if (change) {
      // Angular can't find the mistake: the value is "any".
      this.text = change.currentValue.toFixd(2);
    }
  }
}
