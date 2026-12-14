import { Component, input } from '@angular/core';

type Task = { id: number; name: string; late?: boolean };

@Component({
  selector: 'app-tasks',
  template: `
    @for (task of tasks(); track byId(task)) {
      <p [class.red]="(task.late ?? false) && marked()">
        {{ task.name }}
      </p>
    }
  `,
})
export class Tasks {
  readonly tasks = input.required<Task[]>();
  readonly marked = input(true);

  byId(task: Task): number {
    return task.id;
  }
}
