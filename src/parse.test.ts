import { describe, expect, it, vi } from "vitest";
import { parse } from "./parse";
import type { BaseToken, Processor } from "./typings";

describe("parse", () => {
  it("should return empty array for empty input", () => {
    const processors: Processor[] = [];
    const result = parse("", processors);
    expect(result).toEqual([]);
  });

  it("should use processors to tokenize input", () => {
    interface TestToken extends BaseToken {
      type: "test";
    }
    const processor: Processor<TestToken> = {
      start: vi.fn((input) => (input.startsWith("test") ? 0 : -1)),
      tokenizer: vi.fn(
        () => ({ type: "test", raw: "test", value: "value" } as TestToken)
      ),
    };

    const result = parse("test", [processor]);

    expect(processor.start).toHaveBeenCalledWith("test");
    expect(processor.tokenizer).toHaveBeenCalledWith("test");
    expect(result).toEqual([{ type: "test", raw: "test", value: "value" }]);
  });
  it("should handle fallback tokens", () => {
    interface TestToken extends BaseToken {
      type: "test";
    }
    const processors: Processor<TestToken>[] = [
      {
        start: (input) => input.indexOf("test"),
        tokenizer: (input) => {
          const matches = input.match(/test/);
          if (matches) {
            return { type: "test", raw: matches[0] };
          }
        },
      },
    ];

    const result = parse("test fallback", processors);
    expect(result).toEqual([
      { type: "test", raw: "test" },
      { type: "__FALLBACK__", raw: " fallback" },
    ]);
  });
});
