import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-box',
  standalone: true,
  template: '<canvas #area></canvas>',
})
export class BoxComponent implements AfterViewInit {
  @ViewChild('area') area!: ElementRef<HTMLCanvasElement>;

  private readonly platform = inject(PLATFORM_ID);

  ngAfterViewInit(): void {
    // This also runs on the server.
    if (isPlatformBrowser(this.platform)) {
      const canvas = this.area.nativeElement;
      canvas.getContext('2d')?.fillRect(0, 0, 50, 50);
    }
  }
}
