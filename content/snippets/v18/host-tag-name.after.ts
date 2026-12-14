import {
  Directive,
  HOST_TAG_NAME,
  inject,
} from '@angular/core';

@Directive({
  selector: 'a[appAction], button[appAction]',
  standalone: true,
})
export class ActionDirective {
  readonly isLink = inject(HOST_TAG_NAME) === 'a';
}
