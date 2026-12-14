export const worker = new Worker('./primes.worker', {
  type: 'module',
});
