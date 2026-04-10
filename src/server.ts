import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDB } from "./config/db";

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.get('/' , (req,res) => {
      res.send("Server is Running....")
    })
  app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
  });
});