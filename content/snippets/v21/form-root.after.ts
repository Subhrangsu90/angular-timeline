import { Component, signal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  required,
} from '@angular/forms/signals';
import { sendMessage } from './api';

@Component({
  selector: 'app-contact',
  imports: [FormField, FormRoot],
  template: `
    <form [formRoot]="form">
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
  readonly form = form(
    this.message,
    (path) => {
      required(path.text);
    },
    {
      submission: {
        action: async () => {
          await sendMessage(this.message().text);
        },
      },
    },
  );
}
