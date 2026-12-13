import { signal } from '@angular/core';

const items = signal(['Book']);

// Stores a new array.
items.update((list) => [...list, 'Pen']);
