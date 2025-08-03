import { CVData } from '@/types/cv';

interface ProfessionalTemplateProps {
  data: CVData;
  colorTheme?: string;
}

export default function ProfessionalTemplate({ data, colorTheme = 'blue' }: ProfessionalTemplateProps) {
  const themeColors = {
    blue: { primary: '#1e40af', secondary: '#3b82f6', accent: '#dbeafe' },
    green: { primary: '#059669', secondary: '#10b981', accent: '#d1fae5' },
    purple: { primary: '#7c3aed', secondary: '#8b5cf6', accent: '#ede9fe' },
    red: { primary: '#dc2626', secondary: '#ef4444', accent: '#fee2e2' },
    orange: { primary: '#ea580c', secondary: '#f97316', accent: '#fed7aa' },
    pink: { primary: '#db2777', secondary: '#ec4899', accent: '#fce7f3' },
    indigo: { primary: '#4f46e5', secondary: '#6366f1', accent: '#e0e7ff' },
    gray: { primary: '#374151', secondary: '#6b7280', accent: '#f3f4f6' }
  };

  const colors = themeColors[colorTheme as keyof typeof themeColors] || themeColors.blue;

  return (
    <div className="bg-white shadow-lg" style={{ minHeight: '297mm', width: '210mm', padding: '20mm' }}>
      {/* Header Section */}
      <div className="mb-8" style={{ borderBottom: `3px solid ${colors.primary}`, paddingBottom: '20px' }}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {data.personalInfo.fullName}
            </h1>
            <h2 className="text-xl text-gray-600 mb-4">
              {data.personalInfo.jobTitle}
            </h2>
            
            {/* Contact Info - Horizontal Layout */}
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">البريد الإلكتروني:</span>
                  <span>{data.personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">الهاتف:</span>
                  <span>{data.personalInfo.phone}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">المدينة:</span>
                  <span>{data.personalInfo.address}</span>
                </div>
                {data.personalInfo.website && (
                  <div className="flex items-center gap-2">
                    <span className="font-medium">الموقع:</span>
                    <span>{data.personalInfo.website}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Profile Image */}
          {data.personalInfo.photo && (
            <div className="ml-6">
              <img
                src={data.personalInfo.photo}
                alt="صورة شخصية"
                className="w-32 h-32 rounded-lg object-cover border-4 border-gray-200"
              />
            </div>
          )}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-3 gap-8">
        {/* Main Content - 2 columns */}
        <div className="col-span-2 space-y-6">
          {/* Professional Summary */}
          {data.personalInfo.summary && (
            <section>
              <h3 className="text-xl font-bold mb-3 pb-2" style={{ 
                color: colors.primary,
                borderBottom: `2px solid ${colors.accent}`
              }}>
                نبذة مهنية
              </h3>
              <p className="text-gray-700 leading-relaxed text-justify">
                {data.personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {data.experiences.length > 0 && (
            <section>
              <h3 className="text-xl font-bold mb-4 pb-2" style={{ 
                color: colors.primary,
                borderBottom: `2px solid ${colors.accent}`
              }}>
                الخبرات المهنية
              </h3>
              <div className="space-y-4">
                {data.experiences.map((exp, index) => (
                  <div key={index} className="relative">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">
                          {exp.title}
                        </h4>
                        <div className="text-gray-600 font-medium">
                          {exp.company}
                        </div>
                      </div>
                      <div className="text-sm px-3 py-1 rounded-full" style={{ 
                        backgroundColor: colors.accent,
                        color: colors.primary
                      }}>
                        {exp.startDate} - {exp.endDate}
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <section>
              <h3 className="text-xl font-bold mb-4 pb-2" style={{ 
                color: colors.primary,
                borderBottom: `2px solid ${colors.accent}`
              }}>
                التعليم والمؤهلات
              </h3>
              <div className="space-y-3">
                {data.education.map((edu, index) => (
                  <div key={index} className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {edu.degree}
                      </h4>
                      <div className="text-gray-600">
                        {edu.institution}
                      </div>
                    </div>
                    <div className="text-sm px-3 py-1 rounded-full" style={{ 
                      backgroundColor: colors.accent,
                      color: colors.primary
                    }}>
                      {edu.graduationYear}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar - 1 column */}
        <div className="space-y-6">
          {/* Skills */}
          {(data.skills.technical.length > 0 || data.skills.soft.length > 0) && (
            <section>
              <h3 className="text-lg font-bold mb-3" style={{ color: colors.primary }}>
                المهارات
              </h3>
              <div className="space-y-3">
                {[...data.skills.technical, ...data.skills.soft].map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {skill.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {skill.level}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{ 
                          width: `${skill.level === 'خبير' ? '100' : skill.level === 'متقدم' ? '80' : skill.level === 'متوسط' ? '60' : '40'}%`,
                          backgroundColor: colors.secondary
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {data.languages.length > 0 && (
            <section>
              <h3 className="text-lg font-bold mb-3" style={{ color: colors.primary }}>
                اللغات
              </h3>
              <div className="space-y-2">
                {data.languages.map((lang, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-900">
                      {lang.name}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full" style={{ 
                      backgroundColor: colors.accent,
                      color: colors.primary
                    }}>
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Additional Info Box */}
          <section className="p-4 rounded-lg" style={{ backgroundColor: colors.accent }}>
            <h3 className="text-lg font-bold mb-2" style={{ color: colors.primary }}>
              معلومات إضافية
            </h3>
            <div className="space-y-2 text-sm text-gray-700">
              <div>✓ خبرة في إدارة الفرق</div>
              <div>✓ مهارات تواصل ممتازة</div>
              <div>✓ قدرة على العمل تحت الضغط</div>
              <div>✓ مرونة في أوقات العمل</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}