import { NgModule } from '@angular/core';
import {
  ServerModule,
  platformDynamicServer,
} from '@angular/platform-server';
import { AppComponent } from './app.component';

@NgModule({
  imports: [ServerModule],
  declarations: [AppComponent],
  bootstrap: [AppComponent],
})
export class AppServerModule {}

platformDynamicServer().bootstrapModule(AppServerModule);
