import { NgModule } from '@angular/core';

import { Logger } from './logger';

@NgModule({
  providers: [
    {
      provide: Logger,
      useFactory: () => new Logger('app'),
    },
  ],
})
export class AppModule {}
