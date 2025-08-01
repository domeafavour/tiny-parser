# Tiny Parser

[![npm version](https://img.shields.io/npm/v/@domeadev/tiny-parser.svg)](https://www.npmjs.com/package/@domeadev/tiny-parser)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A lightweight, flexible tokenizer/parser library for JavaScript and TypeScript that makes it easy to parse text into meaningful tokens.

## Installation

### npm

```bash
npm install @domeadev/tiny-parser
```

### yarn

```bash
yarn add @domeadev/tiny-parser
```

### pnpm

```bash
pnpm add @domeadev/tiny-parser
```

## Features

- 🪶 **Lightweight**: Small footprint, zero dependencies
- 🔧 **Flexible**: Define custom processors to handle any text format
- 🧩 **Composable**: Mix and match processors for complex parsing
- 🦺 **Type-safe**: Written in TypeScript with strong typing
- 🧠 **Smart fallbacks**: Handles unparsed content gracefully

## Usage

```typescript
import { parse, type BaseToken, type Processor } from "@domeadev/tiny-parser";

// Define your custom token type
interface NumberToken extends BaseToken {
  type: "number";
  value: number;
}

// Create a processor for numbers
const numberProcessor: Processor<NumberToken> = {
  start: (src) => {
    const match = src.match(/^\d+/);
    return match ? 0 : -1;
  },
  tokenizer: (src) => {
    const match = src.match(/^(\d+)/);
    if (match) {
      return {
        type: "number",
        raw: match[0],
        value: parseInt(match[0], 10),
      };
    }
    return null;
  },
};

// Parse some text
const tokens = parse("123 abc", [numberProcessor]);
console.log(tokens);
/*
[
  { type: 'number', raw: '123', value: 123 },
  { type: '__FALLBACK__', raw: ' abc' }
]
*/
```

## API

### `parse<T extends BaseToken>(input: string, processors: Processor<T>[]): (T | FallbackToken)[]`

Parses the input string using the provided processors and returns an array of tokens.

- `input`: The string to parse
- `processors`: An array of processors to use for parsing
- Returns: An array of tokens (either custom tokens or fallback tokens)

### `BaseToken` interface

```typescript
interface BaseToken {
  type: string;
  raw: string;
}
```

### `FallbackToken` interface

```typescript
interface FallbackToken extends BaseToken {
  type: "__FALLBACK__";
}
```

### `Processor<T>` interface

```typescript
interface Processor<T extends BaseToken = FallbackToken> {
  start: (src: string) => number;
  tokenizer: (src: string) => T | null | undefined;
}
```

- `start`: Function that returns the position where this processor should start parsing, or `-1` if it can't handle the input
- `tokenizer`: Function that converts a portion of the input into a token, or returns null/undefined if parsing fails

### Utility Functions

- `isToken(token: any): token is BaseToken`: Checks if an object is a valid token
- `isFallbackToken(token: any): token is FallbackToken`: Checks if a token is a fallback token
- `createFallbackToken(raw: string): FallbackToken`: Creates a new fallback token

## Examples

### Parsing a Simple Programming Language

```typescript
import { parse, type BaseToken, type Processor } from "@domeadev/tiny-parser";

// Define token types
interface KeywordToken extends BaseToken {
  type: "keyword";
}

interface IdentifierToken extends BaseToken {
  type: "identifier";
}

interface NumberToken extends BaseToken {
  type: "number";
  value: number;
}

// Create processors
const keywordProcessor: Processor<KeywordToken> = {
  start: (src) => {
    const match = src.match(/^(if|else|while|for)/);
    return match ? 0 : -1;
  },
  tokenizer: (src) => {
    const match = src.match(/^(if|else|while|for)/);
    if (match) {
      return { type: "keyword", raw: match[0] };
    }
    return null;
  },
};

const identifierProcessor: Processor<IdentifierToken> = {
  start: (src) => {
    const match = src.match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
    return match ? 0 : -1;
  },
  tokenizer: (src) => {
    const match = src.match(/^([a-zA-Z_][a-zA-Z0-9_]*)/);
    if (match) {
      return { type: "identifier", raw: match[0] };
    }
    return null;
  },
};

const numberProcessor: Processor<NumberToken> = {
  start: (src) => {
    const match = src.match(/^\d+/);
    return match ? 0 : -1;
  },
  tokenizer: (src) => {
    const match = src.match(/^(\d+)/);
    if (match) {
      return {
        type: "number",
        raw: match[0],
        value: parseInt(match[0], 10),
      };
    }
    return null;
  },
};

// Parse some code
const tokens = parse("if count > 10", [
  keywordProcessor,
  identifierProcessor,
  numberProcessor,
]);

console.log(tokens);
/*
[
  { type: 'keyword', raw: 'if' },
  { type: '__FALLBACK__', raw: ' ' },
  { type: 'identifier', raw: 'count' },
  { type: '__FALLBACK__', raw: ' > ' },
  { type: 'number', raw: '10', value: 10 }
]
*/
```

## License

MIT © [domeafavour](https://github.com/domeafavour)
