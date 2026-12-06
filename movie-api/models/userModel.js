import pool from "../config/db.js";

// Find a user by email
export async function findByEmail(email) {
  const result = await pool.query(
    `SELECT id, email, password_hash, role
     FROM users
     WHERE email = $1`,
    [email]
  );

  return result.rows[0] || null;
}

// Create a new user
export async function create(email, passwordHash) {
  const result = await pool.query(
    `INSERT INTO users (email, password_hash)
     VALUES ($1, $2)
     RETURNING id, email, role, created_at`,
    [email, passwordHash]
  );

  return result.rows[0];
}