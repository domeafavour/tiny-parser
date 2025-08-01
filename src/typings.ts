export interface BaseToken {
  type: string;
  raw: string;
}

export interface FallbackToken extends BaseToken {
  type: "__FALLBACK__";
}

export interface Processor<T extends BaseToken = FallbackToken> {
  start: (src: string) => number;
  tokenizer: (src: string) => T | null | undefined;
}
