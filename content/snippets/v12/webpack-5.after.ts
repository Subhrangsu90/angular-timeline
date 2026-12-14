export const worker = new Worker(
  new URL('./primes.worker', import.meta.url)
);
