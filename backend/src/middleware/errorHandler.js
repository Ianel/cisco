export const errorMiddlewware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";

  console.error({ stack: err.stack });

  res.status(statusCode).json({
    success: false,
    message,
    data: null,
  });
};
