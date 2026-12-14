import { HttpClient } from '@angular/common/http';
import { APP_INITIALIZER } from '@angular/core';

// Angular waited only for a promise.
export function loadSettings(http: HttpClient) {
  return () => http.get('/api/settings').toPromise();
}

export const settingsProvider = {
  provide: APP_INITIALIZER,
  useFactory: loadSettings,
  deps: [HttpClient],
  multi: true,
};
