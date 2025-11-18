export const logMiddleware = (req, res, next) => {
  const date = new Date(Date.now());

  console.log(
    `${date.toISOString()} ${res.statusCode} ${req.method} ${req.url}`,
  );

  next();
};
