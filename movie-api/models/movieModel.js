
import pool from "../config/db.js";

// Return all movies, with optional filtering and sorting
export async function findAll(filters = {}) {
  const conditions = [];
  const values = [];

  if (filters.director) {
    values.push(filters.director);
    conditions.push(`LOWER(director) = LOWER($${values.length})`);
  }

  if (filters.year !== undefined) {
    values.push(filters.year);
    conditions.push(`release_year = $${values.length}`);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  const allowedSortFields = {
    id: "id",
    year: "release_year",
    title: "title"
  };

  const sortColumn = allowedSortFields[filters.sortBy] || "id";

  const result = await pool.query(
    `SELECT id, title, director, release_year AS year
     FROM movies
     ${whereClause}
     ORDER BY ${sortColumn}`,
    values
  );

  return result.rows;
}

// Return one movie, or null if it doesn't exist
export async function findById(id) {
  const result = await pool.query(
    `SELECT id, title, director, release_year AS year
     FROM movies
     WHERE id = $1`,
    [id]
  );

  return result.rows[0] || null;
}

// Create a movie
export async function create(movie) {
  const result = await pool.query(
    `INSERT INTO movies (title, director, release_year)
     VALUES ($1, $2, $3)
     RETURNING id, title, director, release_year AS year`,
    [movie.title, movie.director, movie.year]
  );

  return result.rows[0];
}

// Replace all movie fields
export async function replace(id, movie) {
  const result = await pool.query(
    `UPDATE movies
     SET title = $1, director = $2, release_year = $3
     WHERE id = $4
     RETURNING id, title, director, release_year AS year`,
    [movie.title, movie.director, movie.year, id]
  );

  return result.rows[0] || null;
}

// Update selected movie fields
export async function update(id, updates) {
  const allowedFields = {
    title: "title",
    director: "director",
    year: "release_year"
  };

  const setClauses = [];
  const values = [];

  for (const [field, value] of Object.entries(updates)) {
    values.push(value);
    setClauses.push(`${allowedFields[field]} = $${values.length}`);
  }

  values.push(id);

  const result = await pool.query(
    `UPDATE movies
     SET ${setClauses.join(", ")}
     WHERE id = $${values.length}
     RETURNING id, title, director, release_year AS year`,
    values
  );

  return result.rows[0] || null;
}

// Delete a movie
export async function remove(id) {
  const result = await pool.query(
    `DELETE FROM movies
     WHERE id = $1
     RETURNING id`,
    [id]
  );

  return result.rows.length > 0;
}
