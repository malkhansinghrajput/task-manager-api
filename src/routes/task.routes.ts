import { Router } from "express";
import {
  createTask,
  getTaskById,
  updateTask,
  deleteTask
} from "../controllers/task.controller";

const router = Router();

router.post("/", createTask);
router.get("/:id", getTaskById);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);


export default router;