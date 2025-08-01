import type { BaseToken } from "./typings";

export function isToken<T extends BaseToken = BaseToken>(token: any): token is T {
  return (
    token &&
    typeof token === "object" &&
    typeof token.type === "string" &&
    typeof token.raw === "string"
  );
}
