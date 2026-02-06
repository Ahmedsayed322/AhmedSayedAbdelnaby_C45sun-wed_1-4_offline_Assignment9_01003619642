import { ApiError } from "../../utils/index.js";

export const MongooseError = async (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const statusCode = 400;
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
    throw new ApiError(message, statusCode);
  }

  if (err.name === 'CastError') {
    const statusCode = 400;
    const message = `Invalid ${err.path}`;
    throw new ApiError(message, statusCode);
  }

  if (err.code === 11000) {
    const statusCode = 409;
    const message = `${Object.keys(err.keyValue)[0]} already exists.`;
    throw new ApiError(message, statusCode);
  }
  next(err);
};
