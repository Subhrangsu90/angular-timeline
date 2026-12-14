import {
  inject,
  Injectable,
  PendingTasks,
  signal,
} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly tasks = inject(PendingTasks);
  readonly news = signal<string[]>([]);

  load(): void {
    // The server waits until this function is done.
    this.tasks.run(async () => {
      const answer = await fetch('https://shop.com/news');
      this.news.set(await answer.json());
    });
  }
}
