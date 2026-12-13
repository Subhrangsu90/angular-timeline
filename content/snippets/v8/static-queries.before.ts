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
  // Angular decides when this is ready. Adding an *ngIf
  // to the template could change the moment.
  @ViewChild('box') box: ElementRef;

  ngOnInit() {
    this.box.nativeElement.focus();
  }
}
