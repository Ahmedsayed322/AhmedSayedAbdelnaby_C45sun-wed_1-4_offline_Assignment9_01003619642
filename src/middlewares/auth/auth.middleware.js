import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../../config/index.js';
import userModel from '../../Db/models/user.model.js';

export const auth = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith('Bearer ')) {
      return res
        .status(401)
        .json({ success: false, message: 'user not found.' });
    }
    const [_, token] = authorization.split(' ');
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await userModel.findById(decoded.id);
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'user not found.' });
    }
    req.user = user;
    req.token = token;
    next();
  } catch (e) {
    if (e.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token.',
      });
    }
    if (e.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired.',
      });
    }
    return res.status(401).json({
      success: false,
      message: 'Authentication failed.',
    });
  }
};
