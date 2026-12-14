import { Component } from '@angular/core';
import {
  FormControl,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  provideNativeDateAdapter,
} from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import {
  MatTimepickerModule,
} from '@angular/material/timepicker';

@Component({
  selector: 'app-booking',
  imports: [
    MatInputModule,
    MatTimepickerModule,
    ReactiveFormsModule,
  ],
  providers: [provideNativeDateAdapter()],
  template: `
    <mat-form-field>
      <mat-label>Time</mat-label>
      <input
        matInput
        [matTimepicker]="picker"
        [formControl]="time"
      />
      <mat-timepicker-toggle matIconSuffix [for]="picker" />
      <mat-timepicker #picker interval="30min" />
    </mat-form-field>
  `,
})
export class BookingComponent {
  readonly time = new FormControl<Date | null>(null);
}
