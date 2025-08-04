import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await mailService.send({
      to: params.to,
      from: 'noreply@your-domain.com', // Replace with your verified sender email in SendGrid
      subject: params.subject,
      html: params.html,
      text: params.text,
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export function generatePasswordResetEmail(resetUrl: string, language: 'ar' | 'en' = 'ar') {
  if (language === 'ar') {
    return {
      subject: 'استعادة كلمة المرور - منشئ السير الذاتية',
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">منشئ السير الذاتية</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">استعادة كلمة المرور</p>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2 style="color: #333; margin-bottom: 20px;">مرحباً،</h2>
            
            <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
              لقد تلقينا طلباً لإعادة تعيين كلمة المرور الخاصة بحسابك في منصة منشئ السير الذاتية.
            </p>
            
            <p style="color: #666; line-height: 1.6; margin-bottom: 30px;">
              إذا لم تطلب إعادة تعيين كلمة المرور، يمكنك تجاهل هذا البريد الإلكتروني بأمان.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block; font-size: 16px;">
                إعادة تعيين كلمة المرور
              </a>
            </div>
            
            <p style="color: #999; font-size: 14px; line-height: 1.6; margin-top: 30px;">
              <strong>ملاحظة:</strong> هذا الرابط صالح لمدة ساعة واحدة فقط. إذا لم تستخدمه خلال هذا الوقت، ستحتاج لطلب رابط جديد.
            </p>
            
            <div style="border-top: 1px solid #eee; margin-top: 30px; padding-top: 20px; text-align: center;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                © 2025 منشئ السير الذاتية. جميع الحقوق محفوظة.<br>
                المطور: خالد البحري - سلطنة عمان، مسقط
              </p>
            </div>
          </div>
        </div>
      `,
      text: `
        منشئ السير الذاتية - استعادة كلمة المرور
        
        مرحباً،
        
        لقد تلقينا طلباً لإعادة تعيين كلمة المرور الخاصة بحسابك.
        
        لإعادة تعيين كلمة المرور، يرجى النقر على الرابط التالي:
        ${resetUrl}
        
        إذا لم تطلب إعادة تعيين كلمة المرور، يمكنك تجاهل هذا البريد الإلكتروني.
        
        ملاحظة: هذا الرابط صالح لمدة ساعة واحدة فقط.
        
        © 2025 منشئ السير الذاتية
        المطور: خالد البحري - سلطنة عمان، مسقط
      `
    };
  } else {
    return {
      subject: 'Password Reset - CV Builder',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">CV Builder</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">Password Reset</p>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2 style="color: #333; margin-bottom: 20px;">Hello,</h2>
            
            <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
              We received a request to reset the password for your CV Builder account.
            </p>
            
            <p style="color: #666; line-height: 1.6; margin-bottom: 30px;">
              If you didn't request a password reset, you can safely ignore this email.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block; font-size: 16px;">
                Reset Password
              </a>
            </div>
            
            <p style="color: #999; font-size: 14px; line-height: 1.6; margin-top: 30px;">
              <strong>Note:</strong> This link is valid for 1 hour only. If you don't use it within this time, you'll need to request a new link.
            </p>
            
            <div style="border-top: 1px solid #eee; margin-top: 30px; padding-top: 20px; text-align: center;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                © 2025 CV Builder. All rights reserved.<br>
                Developer: Khalid Al-Bahri - Oman, Muscat
              </p>
            </div>
          </div>
        </div>
      `,
      text: `
        CV Builder - Password Reset
        
        Hello,
        
        We received a request to reset the password for your account.
        
        To reset your password, please click the following link:
        ${resetUrl}
        
        If you didn't request a password reset, you can safely ignore this email.
        
        Note: This link is valid for 1 hour only.
        
        © 2025 CV Builder
        Developer: Khalid Al-Bahri - Oman, Muscat
      `
    };
  }
}