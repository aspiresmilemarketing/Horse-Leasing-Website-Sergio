import { describe, it, expect } from "vitest";
import { en } from "@/messages/en";
import { it as itMsg } from "@/messages/it";
import { locales, getDictionary } from "@/lib/i18n";

describe("i18n", () => {
  it("supports en and it", () => { expect(locales).toEqual(["en","it"]); });
  it("it has the same keys as en (fallback allowed but keys present)", () => {
    expect(Object.keys(itMsg).sort()).toEqual(Object.keys(en).sort());
  });
  it("getDictionary returns en for en", () => {
    expect(getDictionary("en")).toBe(en);
  });
});
