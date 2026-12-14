import { Injectable } from '@angular/core';
import {
  HttpContextToken,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';

export const SKIP_LOGIN = new HttpContextToken(() => false);

@Injectable()
export class LoginInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler) {
    if (req.context.get(SKIP_LOGIN)) {
      return next.handle(req);
    }
    return next.handle(
      req.clone({ setHeaders: { Authorization: 'token' } })
    );
  }
}

// In a service:
// http.get('/api/news', {
//   context: new HttpContext().set(SKIP_LOGIN, true),
// });
