const { z } = require('zod');

function validateBody(schema) {
  return (req, res, next) => {
    try {
      const result = schema.safeParse(req.body);

if (!result.success) {
  return res.status(400).json({
    error: {
      message: result.error.errors[0].message,
    },
  });
}

const payload = result.data;
      next();
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid request body',
            details: err.errors,
          },
        });
      }
      next(err);
    }
  };
}

module.exports = { validateBody };

