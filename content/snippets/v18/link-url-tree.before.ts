import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-next',
  standalone: true,
  // No real link: you can't open it in a new tab.
  template: '<button (click)="open()">Next</button>',
})
export class NextComponent {
  private readonly router = inject(Router);

  readonly next = this.router.createUrlTree(['/news'], {
    queryParams: { page: 2 },
  });

  open(): void {
    this.router.navigateByUrl(this.next);
  }
}
