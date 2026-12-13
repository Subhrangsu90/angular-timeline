import { Component } from '@angular/core';

@Component({
  selector: 'app-scores',
  template: `
    <p *ngFor="let name of names()">
      {{ name }}: {{ scores[name] }}
    </p>
  `,
})
export class ScoresComponent {
  scores: { [name: string]: number } = {
    Ada: 10,
    Grace: 12,
  };

  names() {
    return Object.keys(this.scores);
  }
}
