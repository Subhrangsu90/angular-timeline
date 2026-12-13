// ngc has already compiled the app during the build.
import { platformBrowser } from '@angular/platform-browser';
import { AppModuleNgFactory } from '../aot/src/app/app.module.ngfactory';

platformBrowser()
  .bootstrapModuleFactory(AppModuleNgFactory);
