import { ContributionLogModel, LeaderboardModel } from "@devunity/database";
import { leaderboardQuerySchema } from "@devunity/types";
import type { LeaderboardEntry } from "@devunity/types";

function currentPeriodKey(period: string): string {
  const now = new Date();
  const year = now.getUTCFullYear();

  if (period === "weekly") {
    const firstDay = new Date(Date.UTC(year, 0, 1));
    const days = Math.floor((now.getTime() - firstDay.getTime()) / 86_400_000);
    return `${year}-W${Math.ceil((days + firstDay.getUTCDay() + 1) / 7)}`;
  }

  if (period === "monthly") {
    return `${year}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  }

  if (period === "semester") {
    return `${year}-S${now.getUTCMonth() < 6 ? "1" : "2"}`;
  }

  return "overall";
}

export class LeaderboardService {
  async get(query: unknown) {
    const parsed = leaderboardQuerySchema.parse(query);
    const periodKey = currentPeriodKey(parsed.period);
    const snapshot = await LeaderboardModel.findOne({ period: parsed.period, periodKey }).lean();

    if (snapshot) {
      return snapshot;
    }

    const generated = await ContributionLogModel.aggregate<LeaderboardEntry>([
      {
        $group: {
          _id: "$userId",
          score: { $sum: "$score" },
          sourceBreakdown: {
            $push: {
              source: "$source",
              score: "$score",
            },
          },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      { $sort: { score: -1 } },
      {
        $setWindowFields: {
          sortBy: { score: -1 },
          output: {
            rank: { $rank: {} },
          },
        },
      },
      {
        $project: {
          userId: { $toString: "$_id" },
          name: "$user.name",
          username: "$user.username",
          avatarUrl: "$user.avatarUrl",
          score: 1,
          rank: 1,
          previousRank: "$rank",
          rankDelta: { $literal: 0 },
          badges: "$user.badges",
          sourceBreakdown: {
            projects: { $literal: 0 },
            events: { $literal: 0 },
            github: { $literal: 0 },
            mentoring: { $literal: 0 },
            blogs: { $literal: 0 },
            attendance: { $literal: 0 },
            innovation: { $literal: 0 },
          },
        },
      },
      { $limit: 100 },
    ]);

    return {
      period: parsed.period,
      periodKey,
      generatedAt: new Date(),
      entries: generated,
    };
  }
}
