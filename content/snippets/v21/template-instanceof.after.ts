import { HttpErrorResponse } from '@angular/common/http';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-problem',
  template: `
    @let problem = error();
    @if (problem instanceof HttpErrorResponse) {
      <p>The server said: {{ problem.status }}</p>
    } @else {
      <p>Something went wrong.</p>
    }
  `,
})
export class Problem {
  readonly error = input<unknown>();
  // The template sees only what is in the class.
  readonly HttpErrorResponse = HttpErrorResponse;
}
