// Ivy output, shortened. No second file.
import * as i0 from '@angular/core';

export class HelloComponent {
  name = 'Maya';
}

// <p>Hello {{ name }}</p>
HelloComponent.ɵcmp = i0.ɵɵdefineComponent({
  type: HelloComponent,
  selectors: [['app-hello']],
  template: function (rf, ctx) {
    if (rf & 1) {
      i0.ɵɵelementStart(0, 'p');
      i0.ɵɵtext(1);
      i0.ɵɵelementEnd();
    }
    if (rf & 2) {
      i0.ɵɵadvance(1);
      i0.ɵɵtextInterpolate1('Hello ', ctx.name, '');
    }
  },
});
