import type { LeaderboardEntry } from "@devunity/types";

export type ContributionSource =
  | "projects"
  | "events"
  | "github"
  | "mentoring"
  | "blogs"
  | "attendance"
  | "innovation";

export interface ContributionSignal {
  source: ContributionSource;
  quantity: number;
  qualityMultiplier?: number;
}

export const contributionWeights: Record<ContributionSource, number> = {
  projects: 120,
  events: 45,
  github: 8,
  mentoring: 60,
  blogs: 55,
  attendance: 12,
  innovation: 100,
};

export function calculateContributionScore(signals: ContributionSignal[]): number {
  return Math.round(
    signals.reduce((score, signal) => {
      const multiplier = Math.min(3, Math.max(0.25, signal.qualityMultiplier ?? 1));
      return score + contributionWeights[signal.source] * signal.quantity * multiplier;
    }, 0),
  );
}

export function calculateRankDelta(currentRank: number, previousRank?: number): number {
  if (!previousRank) {
    return 0;
  }

  return previousRank - currentRank;
}

export function applyRankDeltas(entries: Omit<LeaderboardEntry, "rankDelta">[]): LeaderboardEntry[] {
  return entries.map((entry) => ({
    ...entry,
    rankDelta: calculateRankDelta(entry.rank, entry.previousRank),
  }));
}
