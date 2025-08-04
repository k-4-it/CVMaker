import type { Express } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";
import { insertCVSchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";
import { registerUser, loginUser, logoutUser, getCurrentUser, requireAuth } from "./auth";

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

  // Generate PDF export endpoint (placeholder for future implementation)
  app.get("/api/cvs/:id/export/pdf", async (req, res) => {
    try {
      const { id } = req.params;
      const cv = await storage.getCv(id);
      
      if (!cv) {
        return res.status(404).json({ error: "CV not found" });
      }

      // TODO: Implement PDF generation using Puppeteer or similar
      res.status(501).json({ error: "PDF export not yet implemented" });
    } catch (error) {
      console.error("Error exporting CV as PDF:", error);
      res.status(500).json({ error: "Failed to export CV as PDF" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Helper function to generate HTML content for CV export
function generateCvHtml(cv: any): string {
  const data = cv.data;
  const personalInfo = data.personalInfo || {};
  const experiences = data.experiences || [];
  const education = data.education || [];
  const skills = data.skills || { technical: [], soft: [] };
  const languages = data.languages || [];

  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${personalInfo.fullName || 'السيرة الذاتية'}</title>
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Tajawal', sans-serif;
            line-height: 1.6;
            margin: 0;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .cv-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .cv-header {
            background: #2563eb;
            color: white;
            padding: 2rem;
            text-align: center;
        }
        .cv-header h1 {
            margin: 0 0 0.5rem 0;
            font-size: 2rem;
            font-weight: 700;
        }
        .cv-header h2 {
            margin: 0 0 1rem 0;
            font-size: 1.2rem;
            opacity: 0.9;
        }
        .cv-body {
            padding: 2rem;
        }
        .cv-section {
            margin-bottom: 2rem;
        }
        .cv-section h3 {
            color: #2563eb;
            font-size: 1.25rem;
            font-weight: 700;
            margin-bottom: 1rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e5e7eb;
        }
        .experience-item, .education-item {
            margin-bottom: 1.5rem;
            padding-right: 1rem;
            border-right: 4px solid #2563eb;
        }
        .item-title {
            font-weight: 600;
            color: #1f2937;
            margin-bottom: 0.25rem;
        }
        .item-subtitle {
            color: #6b7280;
            font-size: 0.9rem;
            margin-bottom: 0.25rem;
        }
        .item-date {
            display: inline-block;
            background: #f3f4f6;
            color: #2563eb;
            padding: 0.25rem 0.5rem;
            border-radius: 1rem;
            font-size: 0.8rem;
            margin-bottom: 0.5rem;
        }
        .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }
        .skill-tag {
            display: inline-block;
            background: #dbeafe;
            color: #1e40af;
            padding: 0.25rem 0.5rem;
            border-radius: 0.25rem;
            font-size: 0.8rem;
            margin: 0.25rem 0.25rem 0.25rem 0;
        }
        .soft-skill-tag {
            background: #dcfce7;
            color: #166534;
        }
        .language-tag {
            display: inline-block;
            background: #f3f4f6;
            color: #374151;
            padding: 0.5rem 0.75rem;
            border-radius: 1rem;
            font-size: 0.9rem;
            margin: 0.25rem 0.25rem 0.25rem 0;
        }
        @media print {
            body { background: white; padding: 0; }
            .cv-container { box-shadow: none; }
        }
    </style>
</head>
<body>
    <div class="cv-container">
        <div class="cv-header">
            <h1>${personalInfo.fullName || ''}</h1>
            <h2>${personalInfo.jobTitle || ''}</h2>
            <div>
                ${personalInfo.email ? `<p>📧 ${personalInfo.email}</p>` : ''}
                ${personalInfo.phone ? `<p>📱 ${personalInfo.phone}</p>` : ''}
                ${personalInfo.address ? `<p>📍 ${personalInfo.address}</p>` : ''}
            </div>
        </div>
        
        <div class="cv-body">
            ${personalInfo.summary ? `
            <div class="cv-section">
                <h3>نبذة شخصية</h3>
                <p>${personalInfo.summary}</p>
            </div>
            ` : ''}
            
            ${experiences.length > 0 ? `
            <div class="cv-section">
                <h3>الخبرات العملية</h3>
                ${experiences.map(exp => `
                <div class="experience-item">
                    <div class="item-title">${exp.title || ''}</div>
                    <div class="item-subtitle">${exp.company || ''}</div>
                    <div class="item-date">${exp.startDate || ''} - ${exp.isCurrent ? 'حتى الآن' : (exp.endDate || '')}</div>
                    ${exp.description ? `<p>${exp.description}</p>` : ''}
                </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${education.length > 0 ? `
            <div class="cv-section">
                <h3>التعليم</h3>
                ${education.map(edu => `
                <div class="education-item">
                    <div class="item-title">${edu.degree || ''}</div>
                    <div class="item-subtitle">${edu.institution || ''}</div>
                    <div class="item-date">${edu.graduationYear || ''}</div>
                </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${(skills.technical.length > 0 || skills.soft.length > 0) ? `
            <div class="cv-section">
                <h3>المهارات</h3>
                <div class="skills-grid">
                    ${skills.technical.length > 0 ? `
                    <div>
                        <h4>المهارات التقنية</h4>
                        <div>
                            ${skills.technical.map(skill => `<span class="skill-tag">${skill.name || ''}</span>`).join('')}
                        </div>
                    </div>
                    ` : ''}
                    ${skills.soft.length > 0 ? `
                    <div>
                        <h4>المهارات الشخصية</h4>
                        <div>
                            ${skills.soft.map(skill => `<span class="skill-tag soft-skill-tag">${skill.name || ''}</span>`).join('')}
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>
            ` : ''}
            
            ${languages.length > 0 ? `
            <div class="cv-section">
                <h3>اللغات</h3>
                <div>
                    ${languages.map(lang => `<span class="language-tag">${lang.name || ''} - ${lang.level || ''}</span>`).join('')}
                </div>
            </div>
            ` : ''}
        </div>
    </div>
</body>
</html>
  `;
}
