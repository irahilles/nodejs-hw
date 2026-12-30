import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';
import { tags } from '../constants/tags.js';

export const getAllNotesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(5).max(20).default(10),
    tag: Joi.string()
      .valid(...tags)
      .messages({
        'string.base': 'Tag must be a string',
        'any.only': `Tag must be one of: ${tags.join(', ')}`,
      }),
    search: Joi.string().trim().allow(''),
    sortBy: Joi.string().valid('_id'),
    sortOrder: Joi.string().valid('asc', 'desc'),
  }),
};

const objectIdValidator = (value, helpers) => {
  return !isValidObjectId(value) ? helpers.message('Invalid id format') : value;
};

export const noteIdSchema = {
  [Segments.PARAMS]: Joi.object({
    noteId: Joi.string().custom(objectIdValidator).required(),
  }),
};

export const createNoteSchema = {
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().min(1).required().messages({
      'string.base': 'Title must be a string',
      'string.empty': 'Title cannot be empty',
      'string.min': 'Title should have at least 1 character',
      'any.required': 'Title is required',
    }),
    content: Joi.string().trim().allow('').messages({
      'string.base': 'Content must be a string',
    }),
    tag: Joi.string()
      .valid(...tags)
      .messages({
        'string.base': 'Tag must be a string',
        'any.only': `Tag must be one of: ${tags.join(', ')}`,
      }),
  }),
};

export const updateNoteSchema = {
  ...noteIdSchema,
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().min(1).messages({
      'string.base': 'Title must be a string',
      'string.empty': 'Title cannot be empty',
      'string.min': 'Title should have at least 1 character',
    }),
    content: Joi.string().trim().allow('').messages({
      'string.base': 'Content must be a string',
    }),
    tag: Joi.string()
      .valid(...tags)
      .messages({
        'string.base': 'Tag must be a string',
        'any.only': `Tag must be one of: ${tags.join(', ')}`,
      }),
  })
    .min(1)
    .required()
    .messages({
      'object.min': 'Provide at least one field to update',
    }),
};
