import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { join } from 'node:path';

import bootstrap from './src/main.server';

const folder = join(import.meta.dirname, '../browser');
const page = join(folder, '../server/index.server.html');
const engine = new CommonEngine();
const app = express();

app.get('**', (req, res, next) => {
  engine
    .render({
      bootstrap,
      documentFilePath: page,
      url: `https://shop.com${req.originalUrl}`,
      publicPath: folder,
      providers: [
        { provide: APP_BASE_HREF, useValue: req.baseUrl },
      ],
    })
    .then((html) => res.send(html))
    .catch(next);
});
