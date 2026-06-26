import type { PipelineStage } from "mongoose";

export function buildContributionLeaderboardPipeline(startDate?: Date, endDate?: Date): PipelineStage[] {
  const match: Record<string, unknown> = {};

  if (startDate || endDate) {
    match.occurredAt = {
      ...(startDate ? { $gte: startDate } : {}),
      ...(endDate ? { $lte: endDate } : {}),
    };
  }

  return [
    { $match: match },
    {
      $group: {
        _id: {
          userId: "$userId",
          source: "$source",
        },
        score: { $sum: "$score" },
      },
    },
    {
      $group: {
        _id: "$_id.userId",
        score: { $sum: "$score" },
        sources: {
          $push: {
            k: "$_id.source",
            v: "$score",
          },
        },
      },
    },
    {
      $set: {
        sourceBreakdown: { $arrayToObject: "$sources" },
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user",
        pipeline: [{ $project: { name: 1, username: 1, avatarUrl: 1, badges: 1 } }],
      },
    },
    { $unwind: "$user" },
    { $sort: { score: -1, "user.name": 1 } },
    {
      $setWindowFields: {
        sortBy: { score: -1 },
        output: {
          rank: { $rank: {} },
        },
      },
    },
  ];
}
