
import Joi from "joi";

const currentYear = new Date().getFullYear();

const movieFields = {
  title: Joi.string().trim().min(1).max(255),
  director: Joi.string().trim().min(1).max(255),
  year: Joi.number().integer().min(1888).max(currentYear + 5)
};

// Schema for POST - all fields are required
export const movieCreateSchema = Joi.object({
  title: movieFields.title.required(),
  director: movieFields.director.required(),
  year: movieFields.year.required()
}).unknown(false);

// Schema for PUT - all fields are required
export const movieReplaceSchema = Joi.object({
  title: movieFields.title.required(),
  director: movieFields.director.required(),
  year: movieFields.year.required()
}).unknown(false);

// Schema for PATCH - fields are optional,
// but at least one field must be provided
export const movieUpdateSchema = Joi.object(movieFields)
  .min(1)
  .unknown(false);
