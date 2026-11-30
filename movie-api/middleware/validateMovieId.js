
export default function validateMovieId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: {
        code: "INVALID_ID",
        message: "Movie ID must be a positive integer"
      }
    });
  }

  // Make the validated ID available to the Controller
  res.locals.movieId = id;

  next();
}
