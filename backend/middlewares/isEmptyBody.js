import { HttpError } from "../helpers/index.js";

// Middleware to check for empty request body
const isEmptyBody = (req, res, next) => {
  const { length } = Object.keys(req.body);
  if (!length) {
    return next(HttpError(400, "Body must have fields"));
  }
  next();
};

export default isEmptyBody;