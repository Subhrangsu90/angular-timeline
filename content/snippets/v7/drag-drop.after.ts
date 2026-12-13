import { Component } from '@angular/core';
import {
  CdkDragDrop,
  moveItemInArray,
} from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-tasks',
  template: `
    <ul cdkDropList (cdkDropListDropped)="drop($event)">
      <li *ngFor="let task of tasks" cdkDrag>{{ task }}</li>
    </ul>
  `,
})
export class TasksComponent {
  tasks = ['Plan', 'Write', 'Review'];

  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(
      this.tasks,
      event.previousIndex,
      event.currentIndex
    );
  }
}
