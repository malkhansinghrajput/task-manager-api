import express from "express";
import taskRoutes from "./routes/task.routes";
import { logger } from "./middleware/logger.middleware";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(express.json());

//Logger middleware
app.use(logger);

//Routes
app.use("/api/tasks", taskRoutes);

//Error handler (always LAST)
app.use(errorHandler);

export default app;