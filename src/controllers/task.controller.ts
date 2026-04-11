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

// GET ALL (FILTER + PAGINATION)
export const getTasks = async (req: Request, res: Response) => {
  try {
    const { status, tags, priority, dueBefore, page = 1, limit = 10 } = req.query;

    const query: any = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (tags) query.tags = tags;
    if (dueBefore) query.dueDate = { $lt: new Date(dueBefore as string) };

    const tasks = await Task.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .lean();

    res.json({ success: true, data: tasks });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET ONE
export const getTaskById = async (req: Request, res: Response) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    res.json({ success: true, data: task });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE
export const updateTask = async (req: Request, res: Response) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });

    res.json({ success: true, data: task });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE
export const deleteTask = async (req: Request, res: Response) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};