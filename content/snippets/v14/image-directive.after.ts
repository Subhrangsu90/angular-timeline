import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-photo',
  standalone: true,
  imports: [NgOptimizedImage],
  template: `
    <img
      rawSrc="/hero.jpg"
      width="1200"
      height="600"
      priority
      alt=""
    />
  `,
})
export class HeroPhotoComponent {}
