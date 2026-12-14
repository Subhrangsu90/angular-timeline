import { Injectable } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';

@Injectable({ providedIn: 'root' })
export class BrokenVersionService {
  constructor(updates: SwUpdate) {
    updates.unrecoverable.subscribe((event) => {
      console.error(event.reason);
      document.location.reload();
    });
  }
}
