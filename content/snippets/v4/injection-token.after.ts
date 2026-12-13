import { InjectionToken, Injector } from '@angular/core';

export const API_URL =
  new InjectionToken<string>('API_URL');

export function readUrl(injector: Injector) {
  const url = injector.get(API_URL); // string
  return url.toUpperCase();
}
