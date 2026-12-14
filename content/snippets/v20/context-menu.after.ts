import { Component } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-photo',
  imports: [MatMenuModule],
  template: `
    <!-- Opens with the right mouse button. -->
    <div [matContextMenuTriggerFor]="menu" tabindex="0">
      holiday.jpg
    </div>

    <mat-menu #menu="matMenu">
      <button mat-menu-item>Rename</button>
      <button mat-menu-item>Delete</button>
    </mat-menu>
  `,
})
export class Photo {}
