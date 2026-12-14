import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { UserComponent } from './user.component';

it('shows the user from the address', () => {
  TestBed.configureTestingModule({
    declarations: [UserComponent],
    // A copy of the route, made by hand
    providers: [
      {
        provide: ActivatedRoute,
        useValue: { params: of({ id: '7' }) },
      },
    ],
  });
  const page = TestBed.createComponent(UserComponent);
  page.detectChanges();
  expect(page.nativeElement.textContent).toContain('7');
});
