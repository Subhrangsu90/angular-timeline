import * as _ from 'lodash';

// Warning: depends on 'lodash'. CommonJS or AMD
// dependencies can cause optimization bailouts.
export const save = _.debounce(() => {
  console.log('Saved');
}, 300);
