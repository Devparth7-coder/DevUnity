import { describe, expect, it } from "vitest";
import { calculateContributionScore, calculateRankDelta } from "./scoring";

describe("contribution scoring", () => {
  it("weights contribution sources and applies quality multipliers", () => {
    const score = calculateContributionScore([
      { source: "projects", quantity: 2 },
      { source: "blogs", quantity: 1, qualityMultiplier: 1.5 },
      { source: "attendance", quantity: 4 },
    ]);

    expect(score).toBe(371);
  });

  it("calculates positive rank movement when the current rank improves", () => {
    expect(calculateRankDelta(2, 5)).toBe(3);
  });
});
