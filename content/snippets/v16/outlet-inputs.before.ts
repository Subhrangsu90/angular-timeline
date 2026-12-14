import {
  Component,
  inject,
  OnInit,
  ViewContainerRef,
} from '@angular/core';

import { NewsComponent } from './news.component';

@Component({
  selector: 'app-widget',
  standalone: true,
  template: '',
})
export class WidgetComponent implements OnInit {
  private readonly place = inject(ViewContainerRef);

  ngOnInit(): void {
    const news = this.place.createComponent(NewsComponent);
    news.setInput('topic', 'Sport');
  }
}
