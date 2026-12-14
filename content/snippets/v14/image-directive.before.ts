import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-photo',
  standalone: true,
  template: `
    <img src="/hero.jpg" width="1200" height="600" alt="" />
  `,
})
export class HeroPhotoComponent {}
