import { en } from "@/messages/en";
import { it } from "@/messages/it";

export const locales = ["en", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/**
 * Widen the literal types produced by `as const` so other locale
 * dictionaries can supply different (translated) strings while keeping
 * the exact same shape.
 */
export type Messages = {
  [K in keyof typeof en]: (typeof en)[K] extends object
    ? { [P in keyof (typeof en)[K]]: WidenLeaf<(typeof en)[K][P]> }
    : WidenLeaf<(typeof en)[K]>;
};

type WidenLeaf<T> = T extends readonly string[]
  ? readonly string[]
  : T extends object
    ? { [P in keyof T]: WidenLeaf<T[P]> }
    : T extends string
      ? string
      : T;

const dict = { en, it };

export function getDictionary(locale: Locale): Dictionary {
  return dict[locale];
}

export function isLocale(x: string): x is Locale {
  return (locales as readonly string[]).includes(x);
}

/**
 * Public dictionary shape consumed by components. Uses the widened `Messages`
 * structure (string leaves rather than the `as const` literals from `en`) so a
 * value from either locale — including the Italian `Messages` object — is
 * assignable to it.
 */
export type Dictionary = Messages;
