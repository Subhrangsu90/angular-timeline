import { NgModule } from '@angular/core';

import { Logger } from './logger';

// The compiler needed a named, exported function.
export function createLogger() {
  return new Logger('app');
}

@NgModule({
  providers: [
    { provide: Logger, useFactory: createLogger },
  ],
})
export class AppModule {}
