import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import { z } from 'zod';
import { fromZodError } from 'zod-validation-error';
import { storage } from './storage';

// Registration schema with strong password requirements
const registerSchema = z.object({
  username: z.string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must not exceed 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscore'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[@,.!-]/, 'Password must contain at least one special character (@,.!-)')
});

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required')
});

export async function registerUser(req: Request, res: Response) {
  try {
    // Validate request body
    const validationResult = registerSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      const error = fromZodError(validationResult.error);
      return res.status(400).json({ 
        error: error.message,
        details: validationResult.error.errors 
      });
    }

    const { username, email, password } = validationResult.data;

    // Check if username already exists
    const existingUserByUsername = await storage.getUserByUsername(username);
    if (existingUserByUsername) {
      return res.status(409).json({ 
        error: 'اسم المستخدم موجود بالفعل، يرجى اختيار اسم آخر',
        field: 'username'
      });
    }

    // Check if email already exists
    const existingUserByEmail = await storage.getUserByEmail(email);
    if (existingUserByEmail) {
      return res.status(409).json({ 
        error: 'البريد الإلكتروني مسجل بالفعل، يرجى استخدام بريد آخر',
        field: 'email'
      });
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const newUser = await storage.createUser({
      username,
      email,
      password: hashedPassword,
      provider: 'local',
      firstName: '',
      lastName: '',
      profileImageUrl: null,
      providerId: null,
      isPremium: false,
      subscriptionId: null,
      stripeCustomerId: null
    });

    // Remove password from response and auto-login
    const { password: _, ...userResponse } = newUser;

    // Store user in session for auto-login after registration
    (req as any).session.user = userResponse;

    res.status(201).json({
      user: userResponse,
      message: 'تم إنشاء الحساب بنجاح'
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      error: 'حدث خطأ أثناء إنشاء الحساب، يرجى المحاولة مرة أخرى'
    });
  }
}

export async function loginUser(req: Request, res: Response) {
  try {
    // Validate request body
    const validationResult = loginSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      const error = fromZodError(validationResult.error);
      return res.status(400).json({ error: error.message });
    }

    const { username, password } = validationResult.data;

    // Find user
    const user = await storage.getUserByUsername(username);
    if (!user) {
      return res.status(401).json({ 
        error: 'اسم المستخدم أو كلمة المرور غير صحيحة'
      });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        error: 'اسم المستخدم أو كلمة المرور غير صحيحة'
      });
    }

    // Create session (simplified - in production use proper session management)
    const { password: _, ...userResponse } = user;
    
    // Store user in session
    (req as any).session.user = userResponse;

    res.json({
      user: userResponse,
      message: 'تم تسجيل الدخول بنجاح'
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      error: 'حدث خطأ أثناء تسجيل الدخول، يرجى المحاولة مرة أخرى'
    });
  }
}

export async function logoutUser(req: Request, res: Response) {
  try {
    (req as any).session.destroy((err: any) => {
      if (err) {
        console.error('Logout error:', err);
        return res.status(500).json({ error: 'خطأ في تسجيل الخروج' });
      }
      res.clearCookie('connect.sid');
      res.json({ message: 'تم تسجيل الخروج بنجاح' });
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'خطأ في تسجيل الخروج' });
  }
}

export async function getCurrentUser(req: Request, res: Response) {
  try {
    const sessionUser = (req as any).session?.user;
    
    if (!sessionUser) {
      return res.status(401).json({ error: 'غير مسجل الدخول' });
    }

    // Get fresh user data
    const user = await storage.getUser(sessionUser.id);
    if (!user) {
      return res.status(401).json({ error: 'المستخدم غير موجود' });
    }

    const { password: _, ...userResponse } = user;
    res.json(userResponse);

  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ error: 'خطأ في جلب بيانات المستخدم' });
  }
}

// Middleware to check if user is authenticated
export function requireAuth(req: Request, res: Response, next: Function) {
  const sessionUser = (req as any).session?.user;
  
  if (!sessionUser) {
    return res.status(401).json({ error: 'يجب تسجيل الدخول للوصول لهذه الميزة' });
  }
  
  (req as any).user = sessionUser;
  next();
}