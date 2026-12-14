import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { map } from 'rxjs';
import { Empty } from './empty';
import { Profile } from './profile';

// A guard that only wants to send the user somewhere else,
// on a page that nobody ever sees.
export const routes: Routes = [
  {
    path: 'start',
    component: Empty,
    canActivate: [
      () => {
        const router = inject(Router);
        return inject(Profile)
          .load()
          .pipe(map((p) => router.parseUrl(p.startPage)));
      },
    ],
  },
];
