import { HttpClient } from '@angular/common/http';
import { APP_INITIALIZER } from '@angular/core';

// Angular also waits until an observable completes.
export function loadSettings(http: HttpClient) {
  return () => http.get('/api/settings');
}

export const settingsProvider = {
  provide: APP_INITIALIZER,
  useFactory: loadSettings,
  deps: [HttpClient],
  multi: true,
};
