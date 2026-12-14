import {
  Directive,
  ElementRef,
  inject,
} from '@angular/core';

@Directive({
  selector: 'a[appAction], button[appAction]',
  standalone: true,
})
export class ActionDirective {
  // Not recommended when the app runs on the server
  private readonly element: HTMLElement =
    inject(ElementRef).nativeElement;

  readonly isLink = this.element.tagName === 'A';
}
