function notFoundHandler(req, res) {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
  });
}

function errorHandler(err, req, res, next) {
  // eslint-disable-line no-unused-vars
  console.error(err);

  const status = err.statusCode || err.status || 500;
  const code = err.code || 'INTERNAL_ERROR';

  res.status(status).json({
    error: {
      code,
      message: err.message || 'Something went wrong',
      details: err.details,
    },
  });
}

module.exports = { notFoundHandler, errorHandler };

