import { Injectable } from '@angular/core';
import {
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';

@Injectable()
export class LoginInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler) {
    // A made-up header, only to reach this class.
    if (req.headers.has('X-Skip-Login')) {
      const headers = req.headers.delete('X-Skip-Login');
      return next.handle(req.clone({ headers }));
    }
    return next.handle(
      req.clone({ setHeaders: { Authorization: 'token' } })
    );
  }
}
