import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { map } from 'rxjs';
import { Profile } from './profile';

export const routes: Routes = [
  {
    path: 'start',
    redirectTo: () =>
      inject(Profile)
        .load()
        .pipe(map((p) => p.startPage)),
  },
];
