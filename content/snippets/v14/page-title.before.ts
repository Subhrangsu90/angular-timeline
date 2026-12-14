import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-cart',
  template: '<h1>Your cart</h1>',
})
export class CartComponent implements OnInit {
  constructor(private title: Title) {}

  // The same code in every page
  ngOnInit() {
    this.title.setTitle('Your cart');
  }
}
