import { useState } from 'react';

export function useAuth() {
  // للتطوير - نسمح بالدخول بدون مصادقة
  const [isLoading] = useState(false);
  const [isAuthenticated] = useState(false); // مؤقتاً نسمح بالدخول بدون تسجيل

  return {
    user: null,
    isLoading,
    isAuthenticated,
  };
}