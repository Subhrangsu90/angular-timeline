import { Component, Input } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';

// The page of the route 'users/:id'
@Component({
  selector: 'app-user',
  standalone: true,
  template: 'User {{ id }}',
})
export class UserComponent {
  @Input() id = '';
}

export const appConfig = {
  providers: [
    provideRouter(
      [{ path: 'users/:id', component: UserComponent }],
      withComponentInputBinding(),
    ),
  ],
};
