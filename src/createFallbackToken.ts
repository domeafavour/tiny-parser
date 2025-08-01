import type { FallbackToken } from "./typings";

export function createFallbackToken(raw: string): FallbackToken {
  return {
    type: "__FALLBACK__",
    raw,
  };
}
