import { Component } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-shopping-list',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div formArrayName="items">
        @for (item of items.controls; track item) {
          <input
            aria-label="Item"
            [formControlName]="$index"
          />
        }
      </div>
    </form>
  `,
})
export class ShoppingList {
  readonly items = new FormArray([new FormControl('Tea')]);
  // A group with only one entry.
  readonly form = new FormGroup({ items: this.items });
}
