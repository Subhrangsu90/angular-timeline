import { Component } from '@angular/core';
import {
  FormArray,
  FormControl,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-shopping-list',
  imports: [ReactiveFormsModule],
  template: `
    <form [formArray]="items">
      @for (item of items.controls; track item) {
        <input
          aria-label="Item"
          [formControlName]="$index"
        />
      }
    </form>
  `,
})
export class ShoppingList {
  readonly items = new FormArray([new FormControl('Tea')]);
}
