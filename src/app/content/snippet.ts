/** Kinds of code token the highlighter can produce. Each one has a `tok-*` class in styles.css. */
export type TokenKind =
  | 'plain'
  | 'comment'
  | 'constant'
  | 'function'
  | 'keyword'
  | 'link'
  | 'parameter'
  | 'punctuation'
  | 'string'
  | 'string-expression'
  | 'tag';

export type SnippetLanguage = 'html' | 'ts' | 'js' | 'json' | 'scss' | 'sh';

/** A run of text that shares one kind. A tuple keeps the generated files small. */
export type Token = readonly [kind: TokenKind, text: string];

export interface Snippet {
  readonly language: SnippetLanguage;
  readonly lines: readonly (readonly Token[])[];
}
