import { createFallbackToken } from "./createFallbackToken";
import { isFallbackToken } from "./isFallbackToken";
import type { BaseToken, FallbackToken, Processor } from "./typings";

export function parse<T extends BaseToken>(
  input: string,
  processors: Processor<T>[],
): (T | FallbackToken)[] {
  const tokens: (T | FallbackToken)[] = [];
  let position = 0;
  const length = input.length;

  while (position < length) {
    let matched = false;
    for (const processor of processors) {
      const start = processor.start(input.slice(position));

      if (start < 0) {
        continue;
      }

      const token = processor.tokenizer(input.slice(position));
      if (token) {
        tokens.push(token);
        position += start + token.raw.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      const lastToken = tokens[tokens.length - 1];
      if (lastToken && isFallbackToken(lastToken)) {
        // If the last token is a fallback, we can append to it
        lastToken.raw += input[position];
      } else {
        tokens.push(createFallbackToken(input[position]));
      }
      position++;
    }
  }

  return tokens;
}
