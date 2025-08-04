import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { FileDown, Save, Shield, Clock, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

interface SaveConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  onDownload: () => void;
  isLoggedIn: boolean;
  userName?: string;
}

export function SaveConfirmationDialog({ 
  isOpen, 
  onClose, 
  onSave, 
  onDownload, 
  isLoggedIn,
  userName 
}: SaveConfirmationDialogProps) {
  const { language } = useLanguage();
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave();
    } finally {
      setSaving(false);
      onClose();
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await onDownload();
    } finally {
      setDownloading(false);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md sm:max-w-lg" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-center">
            {language === 'ar' ? '🎉 تم إنشاء سيرتك الذاتية!' : '🎉 Your CV is Ready!'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {language === 'ar' 
              ? 'اختر ما تريد فعله بسيرتك الذاتية الآن'
              : 'Choose what you want to do with your CV now'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {isLoggedIn && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="h-5 w-5 text-green-600" />
                  <span className="font-semibold text-green-800">
                    {language === 'ar' ? `مرحباً ${userName || 'المستخدم'}!` : `Welcome ${userName || 'User'}!`}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-green-700">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>
                      {language === 'ar' 
                        ? 'يمكنك حفظ السيرة الذاتية والعودة لتعديلها لاحقاً'
                        : 'You can save your CV and edit it later'
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span>
                      {language === 'ar' 
                        ? 'إنشاء سير ذاتية إضافية بـ 3 ريال فقط'
                        : 'Create additional CVs for only 3 OMR'
                      }
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-3">
            {isLoggedIn && (
              <Button
                onClick={handleSave}
                disabled={saving}
                className="h-12 bg-blue-600 hover:bg-blue-700 text-white"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {language === 'ar' ? 'جاري الحفظ...' : 'Saving...'}
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'حفظ في حسابي' : 'Save to My Account'}
                  </>
                )}
              </Button>
            )}

            <Button
              onClick={handleDownload}
              disabled={downloading}
              variant={isLoggedIn ? "outline" : "default"}
              className={`h-12 ${!isLoggedIn ? 'bg-green-600 hover:bg-green-700 text-white' : ''}`}
            >
              {downloading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                  {language === 'ar' ? 'جاري التحميل...' : 'Downloading...'}
                </>
              ) : (
                <>
                  <FileDown className="h-4 w-4 mr-2" />
                  {language === 'ar' ? 'تحميل PDF' : 'Download PDF'}
                </>
              )}
            </Button>
          </div>

          {!isLoggedIn && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-blue-700 mb-2">
                  {language === 'ar' 
                    ? 'هل تريد حفظ سيرتك الذاتية والعودة لتعديلها لاحقاً؟'
                    : 'Want to save your CV and edit it later?'
                  }
                </p>
                <Button 
                  variant="link" 
                  className="text-blue-600 underline p-0 h-auto"
                  onClick={() => window.location.href = '/register'}
                >
                  {language === 'ar' ? 'إنشاء حساب مجاني' : 'Create Free Account'}
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            {language === 'ar' ? 'إغلاق' : 'Close'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}