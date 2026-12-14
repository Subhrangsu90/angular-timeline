import { CommonModule } from '@angular/common';
import { Component, Input, NgModule } from '@angular/core';

@Component({
  selector: 'app-user-list',
  template: `
    <p *ngFor="let name of names">{{ name | uppercase }}</p>
  `,
})
export class UserListComponent {
  @Input() names: string[] = [];
}

@NgModule({
  imports: [CommonModule],
  declarations: [UserListComponent],
  exports: [UserListComponent],
})
export class UserListModule {}
