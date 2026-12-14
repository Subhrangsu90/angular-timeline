import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import {
  bootstrapApplication,
} from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AuthService } from './auth.service';

const addLogin: HttpInterceptorFn = (req, next) => {
  const Authorization = inject(AuthService).token;
  return next(req.clone({ setHeaders: { Authorization } }));
};

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptors([addLogin])),
  ],
});
