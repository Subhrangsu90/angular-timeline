import { of } from 'rxjs';
import { filter, map } from 'rxjs/operators';

// The operators are functions that you use in this file.
export const doubled$ = of(1, 2, 3).pipe(
  filter((n) => n > 1),
  map((n) => n * 2)
);
