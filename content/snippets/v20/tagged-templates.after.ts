import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-search-title',
  template: '<h2>{{ quote`Results for ${term()}` }}</h2>',
})
export class SearchTitle {
  readonly term = signal('shoes');

  // Results for “shoes”
  quote(parts: TemplateStringsArray, term: string): string {
    return `${parts[0]}“${term}”${parts[1]}`;
  }
}
