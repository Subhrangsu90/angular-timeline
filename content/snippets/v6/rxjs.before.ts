import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/filter';
import 'rxjs/add/operator/map';

// The imports add methods to every Observable in the app.
export const doubled$ = Observable.of(1, 2, 3)
  .filter((n) => n > 1)
  .map((n) => n * 2);
