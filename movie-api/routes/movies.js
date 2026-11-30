
import express from "express";

import {
  getMovies,
  getMovieById,
  addMovie,
  replaceMovie,
  updateMovie,
  deleteMovie
} from "../controllers/movieController.js";

import validateMovieId from "../middleware/validateMovieId.js";
import validateMovie from "../middleware/validateMovie.js";

import {
  movieCreateSchema,
  movieReplaceSchema,
  movieUpdateSchema
} from "../validation/movieValidation.js";

const router = express.Router();

// GET all movies
router.get("/", getMovies);

// GET one movie
router.get("/:id", validateMovieId, getMovieById);

// POST a new movie
router.post("/", validateMovie(movieCreateSchema), addMovie);

// PUT - replace a movie
router.put(
  "/:id",
  validateMovieId,
  validateMovie(movieReplaceSchema),
  replaceMovie
);

// PATCH - partially update a movie
router.patch(
  "/:id",
  validateMovieId,
  validateMovie(movieUpdateSchema),
  updateMovie
);

// DELETE a movie
router.delete("/:id", validateMovieId, deleteMovie);

export default router;
