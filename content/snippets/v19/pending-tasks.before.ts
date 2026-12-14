import {
  ExperimentalPendingTasks,
  inject,
  Injectable,
  signal,
} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly tasks = inject(ExperimentalPendingTasks);
  readonly news = signal<string[]>([]);

  async load(): Promise<void> {
    const done = this.tasks.add();
    try {
      const answer = await fetch('https://shop.com/news');
      this.news.set(await answer.json());
    } finally {
      done();
    }
  }
}
