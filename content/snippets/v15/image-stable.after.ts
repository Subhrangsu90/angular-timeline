import {
  NgOptimizedImage,
  provideImgixLoader,
} from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-photo',
  standalone: true,
  imports: [NgOptimizedImage],
  // An image service that can make each size
  providers: [
    provideImgixLoader('https://example.imgix.net/'),
  ],
  template: `
    <img
      ngSrc="hero.jpg"
      sizes="100vw"
      width="1200"
      height="600"
      priority
      alt=""
    />
  `,
})
export class HeroPhotoComponent {}
