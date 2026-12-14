import { Component } from '@angular/core';

@Component({
  selector: 'app-save',
  template: '<button (click)="save()">Save</button>',
})
export class SaveComponent {
  save() {
    setTimeout(() => this.finish(), 1000);
  }

  finish() {
    // In Chrome, this trace shows finish() and also
    // save(), which started it. Angular's own files are
    // hidden until you ask for them.
    console.trace('Finished');
  }
}
