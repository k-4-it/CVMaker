import type { Express } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";
import { insertCVSchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";
import { registerUser, loginUser, logoutUser, getCurrentUser, requireAuth } from "./auth";
import { sendEmail, generatePasswordResetEmail } from "./email";
import { forgotPasswordSchema, resetPasswordSchema } from "@shared/schema";
import { nanoid } from "nanoid";
import bcrypt from "bcrypt";
import { optimizeResumeSection, generateJobMatchScore, generateKeywords } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Session Configuration
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true,
    ttl: sessionTtl,
    tableName: "sessions",
  });

  app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-key',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      maxAge: sessionTtl,
    },
  }));

  // Authentication Routes
  app.post('/api/auth/register', registerUser);
  app.post('/api/auth/login', loginUser);
  app.post('/api/auth/logout', logoutUser);
  app.get('/api/logout', logoutUser); // Support both POST and GET for logout
  app.get('/api/auth/user', getCurrentUser);

  // Password Reset Routes
  app.post('/api/auth/forgot-password', async (req, res) => {
    try {
      const result = forgotPasswordSchema.safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const { email } = result.data;
      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        // Don't reveal if email exists or not for security
        return res.json({ message: "إذا كان البريد الإلكتروني موجود، سيتم إرسال رابط الاستعادة" });
      }

      // Generate reset token
      const token = nanoid(32);
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now

      await storage.createPasswordResetToken({
        userId: user.id,
        token,
        email,
        expiresAt,
        used: false,
      });

      // Send email
      const resetUrl = `${req.protocol}://${req.get('host')}/reset-password?token=${token}`;
      const emailContent = generatePasswordResetEmail(resetUrl, 'ar');
      
      const emailSent = await sendEmail({
        to: email,
        subject: emailContent.subject,
        html: emailContent.html,
        text: emailContent.text,
      });

      if (!emailSent) {
        console.error("Email sending failed - check SendGrid configuration");
        return res.status(500).json({ 
          error: "فشل في إرسال البريد الإلكتروني. يرجى التحقق من إعدادات SendGrid أو التواصل مع الدعم الفني." 
        });
      }

      res.json({ message: "تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني" });
    } catch (error) {
      console.error("Error in forgot password:", error);
      res.status(500).json({ error: "حدث خطأ في الخادم" });
    }
  });

  app.post('/api/auth/validate-reset-token', async (req, res) => {
    try {
      const { token } = req.body;
      if (!token) {
        return res.status(400).json({ error: "الرمز مطلوب" });
      }

      const resetToken = await storage.getPasswordResetToken(token);
      if (!resetToken) {
        return res.status(400).json({ error: "رمز غير صالح" });
      }

      if (resetToken.used) {
        return res.status(400).json({ error: "تم استخدام هذا الرمز من قبل" });
      }

      if (new Date() > resetToken.expiresAt) {
        return res.status(400).json({ error: "انتهت صلاحية الرمز" });
      }

      res.json({ message: "الرمز صالح" });
    } catch (error) {
      console.error("Error validating reset token:", error);
      res.status(500).json({ error: "حدث خطأ في الخادم" });
    }
  });

  app.post('/api/auth/reset-password', async (req, res) => {
    try {
      const result = resetPasswordSchema.safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const { token, newPassword } = result.data;
      
      const resetToken = await storage.getPasswordResetToken(token);
      if (!resetToken) {
        return res.status(400).json({ error: "رمز غير صالح" });
      }

      if (resetToken.used) {
        return res.status(400).json({ error: "تم استخدام هذا الرمز من قبل" });
      }

      if (new Date() > resetToken.expiresAt) {
        return res.status(400).json({ error: "انتهت صلاحية الرمز" });
      }

      // Hash the new password
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

      // Update user password
      await storage.updateUserPassword(resetToken.userId, hashedPassword);
      
      // Mark token as used
      await storage.markPasswordResetTokenUsed(token);

      // Clean up expired tokens
      await storage.cleanupExpiredTokens();

      res.json({ message: "تم تغيير كلمة المرور بنجاح" });
    } catch (error) {
      console.error("Error resetting password:", error);
      res.status(500).json({ error: "حدث خطأ في الخادم" });
    }
  });
  
  // CV Routes
  
  // Get user's CVs (requires authentication)
  app.get("/api/cvs", requireAuth, async (req: any, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: "غير مسجل الدخول" });
      }
      
      const cvs = await storage.getUserCVs(userId);
      res.json(cvs);
    } catch (error) {
      console.error("Error fetching CVs:", error);
      res.status(500).json({ error: "فشل في جلب السير الذاتية" });
    }
  });

  // Get a specific CV by ID
  app.get("/api/cvs/:id", async (req, res) => {
    try {
      const cv = await storage.getCVById(req.params.id);
      if (!cv) {
        return res.status(404).json({ error: "السيرة الذاتية غير موجودة" });
      }
      res.json(cv);
    } catch (error) {
      console.error("Error fetching CV:", error);
      res.status(500).json({ error: "فشل في جلب السيرة الذاتية" });
    }
  });

  // Create a new CV (requires authentication)
  app.post("/api/cvs", requireAuth, async (req: any, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: "غير مسجل الدخول" });
      }

      const result = insertCVSchema.safeParse({
        ...req.body,
        userId
      });
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const cv = await storage.createCV(result.data);
      res.status(201).json(cv);
    } catch (error) {
      console.error("Error creating CV:", error);
      res.status(500).json({ error: "فشل في إنشاء السيرة الذاتية" });
    }
  });

  // Update a CV (requires authentication)
  app.put("/api/cvs/:id", requireAuth, async (req: any, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: "غير مسجل الدخول" });
      }

      const result = insertCVSchema.partial().safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const cv = await storage.updateCV(req.params.id, result.data);
      if (!cv) {
        return res.status(404).json({ error: "السيرة الذاتية غير موجودة" });
      }
      res.json(cv);
    } catch (error) {
      console.error("Error updating CV:", error);
      res.status(500).json({ error: "فشل في تحديث السيرة الذاتية" });
    }
  });

  // Delete a CV (requires authentication)
  app.delete("/api/cvs/:id", requireAuth, async (req: any, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: "غير مسجل الدخول" });
      }

      const success = await storage.deleteCV(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "السيرة الذاتية غير موجودة" });
      }
      res.json({ message: "تم حذف السيرة الذاتية بنجاح" });
    } catch (error) {
      console.error("Error deleting CV:", error);
      res.status(500).json({ error: "فشل في حذف السيرة الذاتية" });
    }
  });

  // Get user statistics (requires authentication)
  app.get("/api/user/stats", requireAuth, async (req: any, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: "غير مسجل الدخول" });
      }
      
      const stats = await storage.getUserStats(userId);
      res.json(stats || {
        totalCVs: 0,
        totalDownloads: 0,
        premiumDownloads: 0,
        lastActivity: new Date()
      });
    } catch (error) {
      console.error("Error fetching user stats:", error);
      res.status(500).json({ error: "فشل في جلب الإحصائيات" });
    }
  });

  // Export CV as HTML
  app.get("/api/cvs/:id/export/html", async (req, res) => {
    try {
      const cv = await storage.getCVById(req.params.id);
      
      if (!cv) {
        return res.status(404).json({ error: "السيرة الذاتية غير موجودة" });
      }

      // Increment download count
      await storage.incrementCVDownloads(req.params.id);

      // Generate HTML content (simplified for now)
      const htmlContent = `
<!DOCTYPE html>
<html dir="${cv.language === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8">
  <title>${cv.title}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; }
    .header { text-align: center; margin-bottom: 20px; }
    .section { margin-bottom: 15px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${cv.title}</h1>
  </div>
  <div class="content">
    <pre>${JSON.stringify(cv, null, 2)}</pre>
  </div>
</body>
</html>`;
      
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="cv-${cv.title}.html"`);
      res.send(htmlContent);
    } catch (error) {
      console.error("Error exporting CV as HTML:", error);
      res.status(500).json({ error: "فشل في تصدير السيرة الذاتية" });
    }
  });

  // AI Optimization Routes
  
  // Optimize resume section
  app.post("/api/ai/optimize-section", async (req, res) => {
    try {
      if (!process.env.OPENAI_API_KEY) {
        return res.status(503).json({ 
          error: "خدمة التحسين بالذكاء الاصطناعي غير متاحة حالياً. يرجى المحاولة لاحقاً." 
        });
      }

      const { section, content, jobTitle, industry, language } = req.body;
      
      if (!section || !content) {
        return res.status(400).json({ 
          error: "القسم والمحتوى مطلوبان" 
        });
      }

      const suggestions = await optimizeResumeSection({
        section,
        content,
        jobTitle,
        industry,
        language: language || 'ar'
      });

      res.json({ suggestions });
    } catch (error) {
      console.error("Error optimizing section:", error);
      res.status(500).json({ 
        error: "فشل في تحسين القسم. يرجى التحقق من مفتاح OpenAI API أو المحاولة لاحقاً." 
      });
    }
  });

  // Job match analysis
  app.post("/api/ai/job-match", async (req, res) => {
    try {
      if (!process.env.OPENAI_API_KEY) {
        return res.status(503).json({ 
          error: "خدمة التحليل بالذكاء الاصطناعي غير متاحة حالياً. يرجى المحاولة لاحقاً." 
        });
      }

      const { cvContent, jobDescription, language } = req.body;
      
      if (!cvContent || !jobDescription) {
        return res.status(400).json({ 
          error: "محتوى السيرة الذاتية ووصف الوظيفة مطلوبان" 
        });
      }

      const analysis = await generateJobMatchScore(
        cvContent, 
        jobDescription, 
        language || 'ar'
      );

      res.json(analysis);
    } catch (error) {
      console.error("Error analyzing job match:", error);
      res.status(500).json({ 
        error: "فشل في تحليل التوافق الوظيفي. يرجى التحقق من مفتاح OpenAI API أو المحاولة لاحقاً." 
      });
    }
  });

  // Generate keywords
  app.post("/api/ai/keywords", async (req, res) => {
    try {
      if (!process.env.OPENAI_API_KEY) {
        return res.status(503).json({ 
          error: "خدمة توليد الكلمات المفتاحية غير متاحة حالياً. يرجى المحاولة لاحقاً." 
        });
      }

      const { jobTitle, industry, language } = req.body;
      
      if (!jobTitle || !industry) {
        return res.status(400).json({ 
          error: "المسمى الوظيفي والمجال مطلوبان" 
        });
      }

      const keywords = await generateKeywords(
        jobTitle, 
        industry, 
        language || 'ar'
      );

      res.json({ keywords });
    } catch (error) {
      console.error("Error generating keywords:", error);
      res.status(500).json({ 
        error: "فشل في توليد الكلمات المفتاحية. يرجى التحقق من مفتاح OpenAI API أو المحاولة لاحقاً." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}