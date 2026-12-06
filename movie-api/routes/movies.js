
import express from "express";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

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
router.post(
  "/",
  authenticate,
  validateMovie(movieCreateSchema),
  addMovie
);

router.put(
  "/:id",
  authenticate,
  validateMovieId,
  validateMovie(movieReplaceSchema),
  replaceMovie
);

router.patch(
  "/:id",
  authenticate,
  validateMovieId,
  validateMovie(movieUpdateSchema),
  updateMovie
);

router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  validateMovieId,
  deleteMovie
);

export default router;
