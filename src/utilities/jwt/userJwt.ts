import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '@/infrastructure/database/models/adminUserSchema';

const JWT_SECRET = process.env.JWT_SECRET ;

// Add user to request type
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        uniqueId: string;
        name: string;
      };
    }
  }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void|any|null> => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        message: 'Access token required'
      });
      return;
    }

    // Extract token
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify JWT token
    let decoded: any;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
      });
      return;
    }

    // Find user and check if token matches stored token
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      res.status(401).json({
        success: false,
        message: 'User not found'
      });
      return;
    }

    // Check if user is active
    if (user.status !== 'active') {
      res.status(403).json({
        success: false,
        message: `User account is ${user.status}`
      });
      return;
    }

    // MAIN LOGIC: Check if current token matches stored token
    if (user.accessToken !== token) {
      res.status(401).json({
        success: false,
        message: 'Session expired. Please login again.'
      });
      return;
    }

    // Add user to request
    req.user = {
      id: user._id.toString(),
      uniqueId: user.uniqueId,
      name: user.name
    };

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({
      success: false,
      message: 'Authentication failed'
    });
  }
};