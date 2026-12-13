import { Component } from '@angular/core';

@Component({
  selector: 'app-scores',
  template: `
    <p *ngFor="let score of scores | keyvalue">
      {{ score.key }}: {{ score.value }}
    </p>
  `,
})
export class ScoresComponent {
  scores: { [name: string]: number } = {
    Ada: 10,
    Grace: 12,
  };
}
