import { describe, it, expect } from "vitest";
import { horses } from "@/content/horses";
import { leaseTiers } from "@/content/leaseTiers";
import { reviews } from "@/content/reviews";
import { faqs } from "@/content/faqs";

describe("content integrity", () => {
  it("has at least 6 horses with unique slugs", () => {
    expect(horses.length).toBeGreaterThanOrEqual(6);
    const slugs = horses.map(h => h.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it("includes at least one native Sanfratellano", () => {
    expect(horses.some(h => /sanfratellano/i.test(h.breed))).toBe(true);
  });
  it("every horse has required display fields", () => {
    for (const h of horses) {
      expect(h.name && h.breed && h.level && h.personality && h.images.length).toBeTruthy();
      expect(["available","booked","waitlist"]).toContain(h.availability);
    }
  });
  it("has exactly 3 lease tiers each with a price and inclusions", () => {
    expect(leaseTiers).toHaveLength(3);
    for (const t of leaseTiers) {
      expect(t.priceFrom).toBeGreaterThan(0);
      expect(t.includes.length).toBeGreaterThan(2);
    }
  });
  it("has reviews and faqs", () => {
    expect(reviews.length).toBeGreaterThanOrEqual(4);
    expect(faqs.length).toBeGreaterThanOrEqual(5);
  });
});
