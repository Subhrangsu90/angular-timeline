// tsconfig.json: "experimentalDecorators": false
import {
  inject,
  Injectable,
  InjectionToken,
} from '@angular/core';

export const API_URL = new InjectionToken<string>('API');

@Injectable({ providedIn: 'root' })
export class ApiService {
  readonly url = inject(API_URL);
}
