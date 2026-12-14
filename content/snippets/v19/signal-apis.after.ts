import {
  Component,
  ElementRef,
  input,
  output,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-search',
  template: `
    <label>{{ label() }} <input #box /></label>
    <button (click)="send()">Search</button>
  `,
})
export class SearchComponent {
  readonly label = input('Search');
  readonly search = output<string>();
  readonly box =
    viewChild.required<ElementRef<HTMLInputElement>>('box');

  send(): void {
    this.search.emit(this.box().nativeElement.value);
  }
}
