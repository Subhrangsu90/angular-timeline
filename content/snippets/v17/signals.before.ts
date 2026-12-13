import { signal } from '@angular/core';

const items = signal(['Book']);

// Changes the array that is already stored.
items.mutate((list) => list.push('Pen'));
