import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  RouterTestingHarness,
} from '@angular/router/testing';

import { UserComponent } from './user.component';

it('shows the user from the address', async () => {
  TestBed.configureTestingModule({
    declarations: [UserComponent],
    providers: [
      provideRouter([
        { path: 'users/:id', component: UserComponent },
      ]),
    ],
  });
  const app = await RouterTestingHarness.create('/users/7');
  const page = app.routeNativeElement;
  expect(page?.textContent).toContain('7');
});
