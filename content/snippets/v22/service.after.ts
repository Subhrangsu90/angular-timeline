import { Service, signal } from '@angular/core';

@Service()
export class CartStore {
  readonly items = signal<string[]>([]);
}
