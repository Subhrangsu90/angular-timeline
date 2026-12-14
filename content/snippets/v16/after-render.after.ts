import {
  afterNextRender,
  Component,
  ElementRef,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-box',
  standalone: true,
  template: '<canvas #area></canvas>',
})
export class BoxComponent {
  @ViewChild('area') area!: ElementRef<HTMLCanvasElement>;

  constructor() {
    // Runs once, and only in the browser
    afterNextRender(() => {
      const canvas = this.area.nativeElement;
      canvas.getContext('2d')?.fillRect(0, 0, 50, 50);
    });
  }
}
