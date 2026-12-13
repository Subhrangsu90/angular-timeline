import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-search',
  template: '<input #box />',
})
export class SearchComponent implements OnInit {
  // true: ready in ngOnInit.
  // false: ready in ngAfterViewInit, and *ngIf works.
  @ViewChild('box', { static: true }) box: ElementRef;

  ngOnInit() {
    this.box.nativeElement.focus();
  }
}
