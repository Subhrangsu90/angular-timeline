import { Component, inject } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-import-form',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <input formControlName="name" aria-label="Name" />
      <input formControlName="email" aria-label="Email" />
    </form>
    <button (click)="useDraft()">Use my draft</button>
  `,
})
export class ImportForm {
  readonly form = inject(NonNullableFormBuilder).group({
    name: '',
    email: '',
  });

  useDraft(): void {
    this.form.setValue({ name: 'Mia', email: 'mia@a.dev' });

    // Code does not make a field dirty. This does, for all.
    this.form.markAllAsDirty();
  }
}
