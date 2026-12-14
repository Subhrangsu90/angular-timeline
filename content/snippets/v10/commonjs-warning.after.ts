import { debounce } from 'lodash-es';

// No warning, and only debounce is in the bundle.
export const save = debounce(() => {
  console.log('Saved');
}, 300);
