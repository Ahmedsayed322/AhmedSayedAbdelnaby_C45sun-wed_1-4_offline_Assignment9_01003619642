export const successResponse = (
  res,
  message = undefined,
  statusCode = 200,
  data = undefined,
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};
