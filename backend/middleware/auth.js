const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ message: 'Not authorized' });

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }

  const user = await User.findById(payload.id);
  if (!user || user.tokenVersion !== payload.v) {
    return res.status(401).json({ message: 'Session ended, please log in again' });
  }
  req.user = user;
  next();
};

exports.requireHousehold = (req, res, next) => {
  if (!req.user.householdId) return res.status(403).json({ message: 'Create or join a household first' });
  next();
};
