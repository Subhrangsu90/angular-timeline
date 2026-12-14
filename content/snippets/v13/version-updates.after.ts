import { Injectable } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';

@Injectable({ providedIn: 'root' })
export class UpdateService {
  constructor(updates: SwUpdate) {
    updates.versionUpdates.subscribe((event) => {
      if (event.type === 'VERSION_READY') {
        document.location.reload();
      }
      if (event.type === 'VERSION_INSTALLATION_FAILED') {
        console.error(event.error);
      }
    });
  }
}
