import { Component, signal } from '@angular/core';
import {
  form,
  FormField,
  hidden,
  validate,
  validateHttp,
} from '@angular/forms/signals';

@Component({
  selector: 'app-account',
  imports: [FormField],
  template: `
    <input aria-label="Name" [formField]="form.name" />
    @if (form.name().pending()) {
      <p>Checking…</p>
    }
    <select aria-label="Plan" [formField]="form.plan">
      <option value="free">Free</option>
      <option value="team">Team</option>
    </select>
    @if (!form.seats().hidden()) {
      <input
        type="number"
        aria-label="Seats"
        [formField]="form.seats"
      />
    }
  `,
})
export class Account {
  readonly model = signal({
    name: '',
    plan: 'free',
    seats: 5,
  });

  readonly form = form(this.model, (path) => {
    hidden(
      path.seats,
      ({ valueOf }) => valueOf(path.plan) === 'free',
    );
    validate(path.seats, ({ value }) =>
      value() % 5 === 0
        ? null
        : { kind: 'pack', message: 'Seats come in fives.' },
    );
    validateHttp(path.name, {
      request: ({ value }) =>
        value() ? `/api/names/${value()}` : undefined,
      onSuccess: (answer: { free: boolean }) =>
        answer.free
          ? null
          : { kind: 'taken', message: 'Name is taken.' },
      onError: () => null,
    });
  });
}
