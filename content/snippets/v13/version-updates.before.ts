import { Injectable } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';

@Injectable({ providedIn: 'root' })
export class UpdateService {
  constructor(updates: SwUpdate) {
    // Only says that a new version is ready.
    updates.available.subscribe(() => {
      document.location.reload();
    });
  }
}
