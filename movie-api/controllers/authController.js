import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as userModel from "../models/userModel.js";

// POST /auth/register
export async function register(req, res, next) {
  try {
    const { email, password } = req.body;

    // Check that email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        error: {
          code: "MISSING_CREDENTIALS",
          message: "Email and password are required"
        }
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check whether the user already exists
    const existingUser = await userModel.findByEmail(normalizedEmail);

    if (existingUser) {
      return res.status(409).json({
        error: {
          code: "EMAIL_ALREADY_EXISTS",
          message: "A user with this email already exists"
        }
      });
    }

    // Hash the password before saving it
    const passwordHash = await bcrypt.hash(password, 10);

    // Create the user in the database
    const newUser = await userModel.create(
      normalizedEmail,
      passwordHash
    );

    // Return the user without the password or password hash
    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
}

// POST /auth/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    // Check that email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        error: {
          code: "MISSING_CREDENTIALS",
          message: "Email and password are required"
        }
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find the user in the database
    const user = await userModel.findByEmail(normalizedEmail);

    // Reject unknown users or incorrect passwords
    if (!user) {
      return res.status(401).json({
        error: {
          code: "INVALID_CREDENTIALS",
          message: "Invalid email or password"
        }
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        error: {
          code: "INVALID_CREDENTIALS",
          message: "Invalid email or password"
        }
      });
    }

    // Create a JWT for the authenticated user
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "1h"
      }
    );

    // Return the token to the client
    res.status(200).json({ token });
  } catch (error) {
    next(error);
  }
}