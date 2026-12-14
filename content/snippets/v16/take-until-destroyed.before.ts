import {
  Component,
  inject,
  OnDestroy,
} from '@angular/core';
import { Subject, takeUntil } from 'rxjs';

import { ChatService } from './chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  template: '{{ last }}',
})
export class ChatComponent implements OnDestroy {
  last = '';

  private readonly destroyed$ = new Subject<void>();

  constructor() {
    inject(ChatService)
      .messages$.pipe(takeUntil(this.destroyed$))
      .subscribe((message) => (this.last = message));
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
