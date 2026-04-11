import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 100
    },
    description: String,
    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo"
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium"
    },
    dueDate: Date,
    tags: [String]
  },
  { timestamps: true }
);

// for adding index in database
taskSchema.index({ status: 1 });

export const Task = mongoose.model("Task", taskSchema);