import {
  Component,
  ElementRef,
  ViewChild,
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
  @ViewChild('box') box!: ElementRef<HTMLInputElement>;

  focus() {
    this.box.nativeElement.focus();
  }
}
