import {
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';

@Component({
  selector: 'app-switch',
  standalone: true,
  template: `
    <button (click)="toggle()">
      {{ on ? 'On' : 'Off' }}
    </button>
  `,
})
export class SwitchComponent {
  @Input() on = false;
  @Output() onChange = new EventEmitter<boolean>();

  toggle() {
    this.on = !this.on;
    this.onChange.emit(this.on);
  }
}
