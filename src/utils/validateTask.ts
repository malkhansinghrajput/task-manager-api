import { TaskInput } from "../types/task.types";

export const validateTask = (data: TaskInput) => {
  const errors: string[] = [];

  if (!data.title || data.title.length < 3) {
    errors.push("Title must be at least 3 characters");
  }

  if (data.dueDate && new Date(data.dueDate) <= new Date()) {
    errors.push("Due date must be in future");
  }

  return errors;
};