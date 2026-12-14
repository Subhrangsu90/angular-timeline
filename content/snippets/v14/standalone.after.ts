import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p *ngFor="let name of names">{{ name | uppercase }}</p>
  `,
})
export class UserListComponent {
  @Input() names: string[] = [];
}
