import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';

const engine = new AngularNodeAppEngine();
const app = express();

app.use('/**', (req, res, next) => {
  engine
    .handle(req)
    .then((answer) =>
      answer
        ? writeResponseToNodeResponse(answer, res)
        : next(),
    )
    .catch(next);
});

// `ng serve` uses this server too.
export const reqHandler = createNodeRequestHandler(app);
