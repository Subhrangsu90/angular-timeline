import { isDevMode, NgModule } from '@angular/core';
import {
  ServiceWorkerModule,
} from '@angular/service-worker';

@NgModule({
  imports: [
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
    }),
  ],
})
export class OfflineModule {}
