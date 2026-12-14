import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-search',
  template: `
    <label>{{ label }} <input #box /></label>
    <button (click)="send()">Search</button>
  `,
})
export class SearchComponent {
  @Input() label = 'Search';
  @Output() search = new EventEmitter<string>();
  @ViewChild('box')
  box!: ElementRef<HTMLInputElement>;

  send(): void {
    this.search.emit(this.box.nativeElement.value);
  }
}
