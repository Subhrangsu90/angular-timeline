import { Injector, OpaqueToken } from '@angular/core';

export const API_URL = new OpaqueToken('API_URL');

export function readUrl(injector: Injector) {
  const url = injector.get(API_URL); // any
  return url.toFixed(); // No error, but it fails later.
}
