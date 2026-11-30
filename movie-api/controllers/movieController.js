
import * as movieModel from "../models/movieModel.js";

// GET /movies
export async function getMovies(req, res, next) {
  try {
    const { director, year, sortBy = "id" } = req.query;

    if (year !== undefined) {
      const parsedYear = Number(year);

      if (year.trim() === "" || !Number.isInteger(parsedYear)) {
        return res.status(400).json({
          error: {
            code: "INVALID_QUERY",
            message: "year must be an integer"
          }
        });
      }
    }

    const allowedSortFields = ["id", "year", "title"];

    if (!allowedSortFields.includes(sortBy)) {
      return res.status(400).json({
        error: {
          code: "INVALID_QUERY",
          message: "sortBy must be id, year or title"
        }
      });
    }

    const movies = await movieModel.findAll({
      director,
      year: year !== undefined ? Number(year) : undefined,
      sortBy
    });

    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
}

// GET /movies/:id
export async function getMovieById(req, res, next) {
  try {
    const movie = await movieModel.findById(res.locals.movieId);

    if (!movie) {
      return res.status(404).json({
        error: {
          code: "MOVIE_NOT_FOUND",
          message: "Movie not found"
        }
      });
    }

    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
}

// POST /movies
export async function addMovie(req, res, next) {
  try {
    const movie = await movieModel.create(req.body);

    res.status(201).json(movie);
  } catch (error) {
    next(error);
  }
}

// PUT /movies/:id
export async function replaceMovie(req, res, next) {
  try {
    const movie = await movieModel.replace(
      res.locals.movieId,
      req.body
    );

    if (!movie) {
      return res.status(404).json({
        error: {
          code: "MOVIE_NOT_FOUND",
          message: "Movie not found"
        }
      });
    }

    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
}

// PATCH /movies/:id
export async function updateMovie(req, res, next) {
  try {
    const movie = await movieModel.update(
      res.locals.movieId,
      req.body
    );

    if (!movie) {
      return res.status(404).json({
        error: {
          code: "MOVIE_NOT_FOUND",
          message: "Movie not found"
        }
      });
    }

    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
}

// DELETE /movies/:id
export async function deleteMovie(req, res, next) {
  try {
    const deleted = await movieModel.remove(res.locals.movieId);

    if (!deleted) {
      return res.status(404).json({
        error: {
          code: "MOVIE_NOT_FOUND",
          message: "Movie not found"
        }
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
