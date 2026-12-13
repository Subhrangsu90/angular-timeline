import { Injectable, NgModule } from '@angular/core';

@Injectable()
export class HeroService {}

// The module points at the service, so the service
// stays in the bundle even if nothing uses it.
@NgModule({
  providers: [HeroService],
})
export class AppModule {}
