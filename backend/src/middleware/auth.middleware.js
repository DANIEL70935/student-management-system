const jwt = require('jsonwebtoken');
const { User } = require('../models');

function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({
      error: { code: 'UNAUTHORIZED', message: 'Missing Bearer token' },
    });
  }

  const token = header.slice('Bearer '.length);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.auth = { userId: payload.sub, role: payload.role };
    return next();
  } catch (err) {
    return res.status(401).json({
      error: { code: 'UNAUTHORIZED', message: 'Invalid/expired token' },
    });
  }
}

function requireRole(roles) {
  return async (req, res, next) => {
    requireAuth(req, res, async () => {
      const user = await User.findById(req.auth.userId).select('role');
      const userRole = user?.role;
      if (!userRole || !roles.includes(userRole)) {
        return res.status(403).json({
          error: { code: 'FORBIDDEN', message: 'Insufficient permissions' },
        });
      }
      return next();
    });
  };
}

module.exports = { requireAuth, requireRole };

