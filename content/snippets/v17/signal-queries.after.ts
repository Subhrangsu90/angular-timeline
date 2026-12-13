import {
  Component,
  ElementRef,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-search',
  standalone: true,
  template: `
    <input #box />
    <button (click)="focus()">Search</button>
  `,
})
export class SearchComponent {
  box =
    viewChild.required<ElementRef<HTMLInputElement>>('box');

  focus() {
    this.box().nativeElement.focus();
  }
}
