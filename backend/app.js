import express from "express";
import logger from "morgan";
import cors from "cors";
import "dotenv/config";

import authRouter from "./routes/auth-router.js";


// Init app environment
const app = express();
const formatsLogger = app.get("env") === "development" ? "dev" : "short";

// Middlewares
app.use(logger(formatsLogger))
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/auth", authRouter)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' })
})

// Global Error handler
app.use((err, req, res, next) => {
  const {status = 500, message = "Server error"} = err;
  res.status(status).json({ message, })
})

export default app