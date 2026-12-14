/** For nouns with a normal plural, for example “1 version” and “2 versions”. */
export function count(amount: number, noun: string): string {
  return `${amount} ${noun}${amount === 1 ? '' : 's'}`;
}
