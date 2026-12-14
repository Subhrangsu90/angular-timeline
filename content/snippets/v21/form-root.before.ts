import { Component, signal } from '@angular/core';
import {
  form,
  FormField,
  required,
  submit,
} from '@angular/forms/signals';
import { sendMessage } from './api';

@Component({
  selector: 'app-contact',
  imports: [FormField],
  template: `
    <form novalidate (submit)="send($event)">
      <textarea
        aria-label="Message"
        [formField]="form.text"
      ></textarea>
      <button>Send</button>
    </form>
  `,
})
export class Contact {
  readonly message = signal({ text: '' });
  readonly form = form(this.message, (path) => {
    required(path.text);
  });

  send(event: Event) {
    event.preventDefault();
    submit(this.form, async () => {
      await sendMessage(this.message().text);
    });
  }
}
