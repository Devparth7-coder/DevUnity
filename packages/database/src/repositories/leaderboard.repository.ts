import { LeaderboardModel } from "../models/leaderboard.model";
import type { LeaderboardDocument } from "../models/leaderboard.model";
import { BaseRepository } from "./base.repository";

export class LeaderboardRepository extends BaseRepository<LeaderboardDocument> {
  constructor() {
    super(LeaderboardModel);
  }

  findCurrent(period: string, periodKey: string) {
    return LeaderboardModel.findOne({ period, periodKey }).lean();
  }
}
