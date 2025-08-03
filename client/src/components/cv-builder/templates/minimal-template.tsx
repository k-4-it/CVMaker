import { CVData } from '@/types/cv';

interface MinimalTemplateProps {
  data: CVData;
  colorTheme?: string;
}

export default function MinimalTemplate({ data, colorTheme = 'gray' }: MinimalTemplateProps) {
  const themeColors = {
    blue: { primary: '#1e40af', secondary: '#3b82f6', accent: '#f8fafc' },
    green: { primary: '#059669', secondary: '#10b981', accent: '#f8fafc' },
    purple: { primary: '#7c3aed', secondary: '#8b5cf6', accent: '#f8fafc' },
    red: { primary: '#dc2626', secondary: '#ef4444', accent: '#f8fafc' },
    orange: { primary: '#ea580c', secondary: '#f97316', accent: '#f8fafc' },
    pink: { primary: '#db2777', secondary: '#ec4899', accent: '#f8fafc' },
    indigo: { primary: '#4f46e5', secondary: '#6366f1', accent: '#f8fafc' },
    gray: { primary: '#374151', secondary: '#6b7280', accent: '#f8fafc' }
  };

  const colors = themeColors[colorTheme as keyof typeof themeColors] || themeColors.gray;

  return (
    <div className="bg-white" style={{ minHeight: '297mm', width: '210mm', padding: '25mm' }}>
      {/* Header Section - Clean and Minimal */}
      <div className="mb-10">
        <h1 className="text-5xl font-light text-gray-900 mb-2 tracking-tight">
          {data.personalInfo.fullName}
        </h1>
        <div className="text-lg text-gray-600 mb-6">
          {data.personalInfo.jobTitle}
        </div>
        
        {/* Contact Information - Simple Line */}
        <div className="flex flex-wrap gap-6 text-sm text-gray-600 pb-6" style={{ borderBottom: `1px solid #e5e7eb` }}>
          <span>{data.personalInfo.email}</span>
          <span>{data.personalInfo.phone}</span>
          <span>{data.personalInfo.address}</span>
          {data.personalInfo.website && <span>{data.personalInfo.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <section className="mb-10">
          <p className="text-gray-700 leading-relaxed text-base">
            {data.personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {data.experiences.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-medium text-gray-900 mb-6 uppercase tracking-wider" style={{ 
            borderBottom: `1px solid ${colors.primary}`,
            paddingBottom: '8px'
          }}>
            الخبرات المهنية
          </h2>
          <div className="space-y-6">
            {data.experiences.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between items-baseline mb-2">
                  <div>
                    <h3 className="text-base font-medium text-gray-900">
                      {exp.title}
                    </h3>
                    <div className="text-gray-600 text-sm">
                      {exp.company}
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 font-light">
                    {exp.startDate} — {exp.endDate}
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
        <section className="mb-10">
          <h2 className="text-lg font-medium text-gray-900 mb-6 uppercase tracking-wider" style={{ 
            borderBottom: `1px solid ${colors.primary}`,
            paddingBottom: '8px'
          }}>
            التعليم
          </h2>
          <div className="space-y-4">
            {data.education.map((edu, index) => (
              <div key={index} className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-base font-medium text-gray-900">
                    {edu.degree}
                  </h3>
                  <div className="text-gray-600 text-sm">
                    {edu.institution}
                  </div>
                </div>
                <div className="text-sm text-gray-500 font-light">
                  {edu.graduationYear}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {(data.skills.technical.length > 0 || data.skills.soft.length > 0) && (
        <section className="mb-10">
          <h2 className="text-lg font-medium text-gray-900 mb-6 uppercase tracking-wider" style={{ 
            borderBottom: `1px solid ${colors.primary}`,
            paddingBottom: '8px'
          }}>
            المهارات
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {[...data.skills.technical, ...data.skills.soft].map((skill, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm text-gray-900">
                  {skill.name}
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < (skill.level === 'خبير' ? 5 : skill.level === 'متقدم' ? 4 : skill.level === 'متوسط' ? 3 : 2)
                          ? 'bg-gray-900' 
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-medium text-gray-900 mb-6 uppercase tracking-wider" style={{ 
            borderBottom: `1px solid ${colors.primary}`,
            paddingBottom: '8px'
          }}>
            اللغات
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {data.languages.map((lang, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="text-gray-900">
                  {lang.name}
                </span>
                <span className="text-gray-600">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}