import {
  renderModuleFactory,
} from '@angular/platform-server';

import {
  AppServerModuleNgFactory,
} from './app.server.module.ngfactory';

// Returns the finished HTML of one page.
export function renderPage(url: string, document: string) {
  return renderModuleFactory(AppServerModuleNgFactory, {
    url,
    document, // the text of index.html
  });
}
