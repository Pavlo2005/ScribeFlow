import { HttpError } from "../helpers/index.js";

// Decorator to validate request body against a Joi schema.
const validateBody = (schema) => {
  const func = (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return next(HttpError(400, error.message));
    }

    return next();
  };

  return func;
};

export default validateBody;
