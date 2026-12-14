import { computed, signal } from '@angular/core';

const price = signal(10, { debugName: 'price' });
const total = computed(() => price() * 1.2, {
  debugName: 'total',
});
