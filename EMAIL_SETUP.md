# إعداد البريد الإلكتروني - SendGrid Email Setup

## المشكلة الحالية
نظام استعادة كلمة المرور جاهز تماماً ولكن يحتاج إلى إعداد بريد إلكتروني مصرح به في SendGrid.

## خطوات الحل

### 1. تسجيل بريد المرسل في SendGrid
1. اذهب إلى SendGrid Dashboard
2. Settings > Sender Authentication
3. اختر "Single Sender Verification"
4. أضف بريدك الإلكتروني (مثل: khalid.albahri@gmail.com)
5. تحقق من البريد الإلكتروني

### 2. أو استخدام Domain Authentication (الأفضل)
1. Settings > Sender Authentication > Domain Authentication
2. أضف النطاق الخاص بك
3. قم بإعداد DNS records المطلوبة

### 3. تحديث ملف Email
في `server/email.ts`, غير السطر 24:
```typescript
from: 'your-verified-email@domain.com', // البريد المصرح به في SendGrid
```

## حالة النظام
✅ جدول password_reset_tokens جاهز
✅ صفحات forgot-password و reset-password جاهزة
✅ API endpoints جاهزة
✅ SendGrid API key مضاف
❌ بريد المرسل غير مصرح به (يحتاج إعداد)

## اختبار النظام
بعد إعداد البريد المصرح به، يمكن اختبار النظام من:
- صفحة تسجيل الدخول > نسيت كلمة المرور؟
- أو مباشرة: `/forgot-password`

## المطور
خالد البحري - عُمان، مسقط
الدعم الفني: 93320777 - 77277708