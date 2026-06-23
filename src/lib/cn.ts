/**
 * Minimal className combiner. Joins truthy class values with a single space.
 * Dependency-free; later classes in the list win by normal CSS cascade order,
 * which is sufficient for the variant + `className` override pattern used by
 * the UI primitives.
 */
export type ClassValue = string | number | false | null | undefined;

export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
