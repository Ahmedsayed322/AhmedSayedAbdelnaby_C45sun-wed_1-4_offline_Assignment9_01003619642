import { NODE_ENV } from "../../config/index.js";

export const GlobalErrorHandler = async (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message;
  const isApiError = err.isApiError;
  if (NODE_ENV === 'development') {
    return res.status(statusCode).json({
      success: false,
      message,
      stack: isApiError ? undefined : err.stack,
    });
  }
  return res.status(statusCode).json({
    success: false,
   message: isApiError ? message : statusCode < 500 ? message : 'Internal Server Error',
  });
};
