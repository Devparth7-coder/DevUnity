import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const taskSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 160 },
    description: { type: String, maxlength: 2000 },
    assigneeIds: [{ type: Schema.Types.ObjectId, ref: "User", index: true }],
    createdById: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project", index: true },
    eventId: { type: Schema.Types.ObjectId, ref: "Event", index: true },
    teamId: { type: Schema.Types.ObjectId, ref: "Team", index: true },
    status: {
      type: String,
      enum: ["todo", "in_progress", "review", "done", "cancelled"],
      default: "todo",
      index: true,
    },
    priority: { type: String, enum: ["low", "medium", "high", "urgent"], default: "medium" },
    dueAt: { type: Date, index: true },
    completedAt: { type: Date },
  },
  { timestamps: true, collection: "tasks" },
);

taskSchema.index({ title: "text", description: "text" });
taskSchema.index({ status: 1, dueAt: 1 });

export type TaskDocument = InferSchemaType<typeof taskSchema> & { _id: Types.ObjectId };

export const TaskModel =
  (models.Task as Model<TaskDocument> | undefined) ?? model<TaskDocument>("Task", taskSchema);
