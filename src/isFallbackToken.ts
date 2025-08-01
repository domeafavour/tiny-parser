import { isToken } from "./isToken";
import type { FallbackToken } from "./typings";

export function isFallbackToken(token: any): token is FallbackToken {
  return isToken(token) && token.type === "__FALLBACK__";
}
