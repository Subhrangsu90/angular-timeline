import {
  inject,
  Injectable,
  REQUEST,
  RESPONSE_INIT,
} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class VisitService {
  // Both are `null` in the browser.
  private readonly request = inject(REQUEST);
  private readonly response = inject(RESPONSE_INIT);

  readonly language =
    this.request?.headers.get('accept-language') ?? 'en';

  notFound(): void {
    if (this.response) {
      this.response.status = 404;
    }
  }
}
