// main.ts: the page only starts the worker
import { bootstrapWorkerUi } from '@angular/platform-webworker';

bootstrapWorkerUi('worker-loader.js');

// worker.ts: the app runs here, so AppModule
// imports WorkerAppModule instead of BrowserModule
import { platformWorkerAppDynamic } from '@angular/platform-webworker-dynamic';
import { AppModule } from './app.module';

platformWorkerAppDynamic().bootstrapModule(AppModule);
