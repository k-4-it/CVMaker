import bcrypt from 'bcrypt';
import { storage } from './storage';
import type { RequestHandler } from 'express';

// Simple session-based authentication middleware
export const requireAuth: RequestHandler = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  return res.status(401).json({ error: 'Authentication required' });
};

// Get current user from session
export const getCurrentUser: RequestHandler = async (req, res, next) => {
  if (req.session && req.session.userId) {
    try {
      const user = await storage.getUser(req.session.userId);
      if (user) {
        req.user = user;
        return next();
      }
    } catch (error) {
      console.error('Error getting current user:', error);
    }
  }
  req.user = null;
  next();
};

// Register new user
export const registerUser = async (userData: {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
}) => {
  // Check if user already exists
  const existingUser = await storage.getUserByUsername(userData.username);
  if (existingUser) {
    throw new Error('اسم المستخدم موجود بالفعل');
  }

  const existingEmail = await storage.getUserByEmail(userData.email);
  if (existingEmail) {
    throw new Error('البريد الإلكتروني مسجل بالفعل');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(userData.password, 10);

  // Create user
  const newUser = await storage.createUser({
    ...userData,
    password: hashedPassword,
    provider: 'local',
    isPremium: false
  });

  return newUser;
};

// Login user
export const loginUser = async (username: string, password: string) => {
  const user = await storage.getUserByUsername(username);
  if (!user || !user.password) {
    throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
  }

  return user;
};

// Extend Express Session interface
declare module 'express-session' {
  interface SessionData {
    userId?: string;
  }
}

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}