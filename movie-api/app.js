
import "dotenv/config";
import express from "express";
import morgan from "morgan";
import pool from "./config/db.js";

import movieRouter from "./routes/movies.js";
import notFoundHandler from "./middleware/notFoundHandler.js";
import errorHandler from "./middleware/errorHandler.js";
import authRouter from "./routes/auth.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// Movie routes
app.use("/movies", movieRouter);
app.use("/auth", authRouter);

// Database health check
app.get("/health/database", async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT NOW() AS database_time"
    );

    res.status(200).json({
      status: "ok",
      databaseTime: result.rows[0].database_time
    });
  } catch (error) {
    next(error);
  }
});

// Handle unknown routes
app.use(notFoundHandler);

// Handle unexpected errors
app.use(errorHandler);

// Start the server
app.listen(PORT, () => {
  console.log(`Movie API running at http://localhost:${PORT}`);
});
