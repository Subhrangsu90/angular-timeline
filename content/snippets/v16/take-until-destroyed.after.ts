import { Component, inject } from '@angular/core';
import {
  takeUntilDestroyed,
} from '@angular/core/rxjs-interop';

import { ChatService } from './chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  template: '{{ last }}',
})
export class ChatComponent {
  last = '';

  constructor() {
    inject(ChatService)
      .messages$.pipe(takeUntilDestroyed())
      .subscribe((message) => (this.last = message));
  }
}
