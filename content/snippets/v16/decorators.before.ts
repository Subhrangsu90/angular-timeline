// tsconfig.json: "experimentalDecorators": true
import {
  Inject,
  Injectable,
  InjectionToken,
} from '@angular/core';

export const API_URL = new InjectionToken<string>('API');

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(@Inject(API_URL) readonly url: string) {}
}
