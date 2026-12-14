import { TestBed } from '@angular/core/testing';

import { CounterComponent } from './counter.component';

it('counts', () => {
  const fixture = TestBed.createComponent(CounterComponent);
  const page: HTMLElement = fixture.nativeElement;

  // Every test knows the HTML of the component.
  page.querySelector<HTMLElement>('button.add').click();
  fixture.detectChanges();

  const total = page.querySelector('.total');
  expect(total.textContent).toBe('1');
});
