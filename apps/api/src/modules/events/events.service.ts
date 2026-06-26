import { EventModel } from "@devunity/database";
import { eventCreateSchema, paginationQuerySchema } from "@devunity/types";
import { AppError, NotFoundError } from "@devunity/utils";

export class EventsService {
  async list(query: unknown) {
    const parsed = paginationQuerySchema.parse(query);
    const filter = {
      status: "published",
      ...(parsed.search ? { $text: { $search: parsed.search } } : {}),
    };
    const skip = (parsed.page - 1) * parsed.limit;
    const [items, total] = await Promise.all([
      EventModel.find(filter).sort({ startsAt: 1 }).skip(skip).limit(parsed.limit).lean(),
      EventModel.countDocuments(filter),
    ]);

    return {
      items,
      pagination: {
        page: parsed.page,
        limit: parsed.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / parsed.limit)),
        hasNextPage: parsed.page * parsed.limit < total,
        hasPreviousPage: parsed.page > 1,
      },
    };
  }

  create(createdById: string, input: unknown) {
    const payload = eventCreateSchema.parse(input);

    if (payload.endsAt <= payload.startsAt) {
      throw new AppError("Event end time must be after start time", 400, "INVALID_EVENT_DATES");
    }

    return EventModel.create({
      ...payload,
      organizerIds: [createdById],
      status: "published",
    });
  }

  async register(eventId: string, userId: string) {
    const event = await EventModel.findById(eventId);

    if (!event) {
      throw new NotFoundError("Event");
    }

    if (event.capacity && event.registeredUserIds.length >= event.capacity) {
      throw new AppError("Event capacity has been reached", 409, "EVENT_FULL");
    }

    const alreadyRegistered = event.registeredUserIds.some((id) => id.toString() === userId);

    if (!alreadyRegistered) {
      event.registeredUserIds.push(userId as never);
      await event.save();
    }

    return event.toObject();
  }
}
