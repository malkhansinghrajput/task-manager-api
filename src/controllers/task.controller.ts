import { Request, Response } from "express";
import { Task } from "../models/task.model";
import { validateTask } from "../utils/validateTask";

// CREATE
export const createTask = async (req: Request, res: Response) => {
  try {
    const errors = validateTask(req.body);

    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const task = await Task.create(req.body);

    res.status(201).json({ success: true, data: task });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

