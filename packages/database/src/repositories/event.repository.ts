import { EventModel } from "../models/event.model";
import type { EventDocument } from "../models/event.model";
import { BaseRepository } from "./base.repository";

export class EventRepository extends BaseRepository<EventDocument> {
  constructor() {
    super(EventModel);
  }

  findUpcoming(limit = 8) {
    return EventModel.find({
      status: "published",
      startsAt: { $gte: new Date() },
    })
      .sort({ startsAt: 1 })
      .limit(limit)
      .lean();
  }
}
