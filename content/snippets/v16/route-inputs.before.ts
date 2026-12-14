import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

// The page of the route 'users/:id'
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [AsyncPipe],
  template: 'User {{ id$ | async }}',
})
export class UserComponent {
  readonly id$ = inject(ActivatedRoute).paramMap.pipe(
    map((params) => params.get('id')),
  );
}
