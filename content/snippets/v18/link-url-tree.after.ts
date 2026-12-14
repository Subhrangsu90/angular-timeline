import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-next',
  standalone: true,
  imports: [RouterLink],
  template: '<a [routerLink]="next">Next</a>',
})
export class NextComponent {
  readonly next = inject(Router).createUrlTree(['/news'], {
    queryParams: { page: 2 },
  });
}
