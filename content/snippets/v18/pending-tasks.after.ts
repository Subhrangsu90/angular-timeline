import {
  Component,
  ExperimentalPendingTasks,
  inject,
  signal,
} from '@angular/core';

import { loadReport } from './load-report';

@Component({
  selector: 'app-report',
  standalone: true,
  template: '{{ text() }}',
})
export class ReportComponent {
  private readonly tasks = inject(ExperimentalPendingTasks);
  readonly text = signal('');

  constructor() {
    this.load();
  }

  private async load(): Promise<void> {
    // The server waits until done() is called.
    const done = this.tasks.add();
    try {
      this.text.set(await loadReport());
    } finally {
      done();
    }
  }
}
