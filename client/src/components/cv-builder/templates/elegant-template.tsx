import { CVData } from '@/types/cv';

interface ElegantTemplateProps {
  data: CVData;
  colorTheme?: string;
}

export default function ElegantTemplate({ data, colorTheme = 'indigo' }: ElegantTemplateProps) {
  const themeColors = {
    blue: { primary: '#1e40af', secondary: '#3b82f6', accent: '#f0f4ff', light: '#f8faff' },
    green: { primary: '#059669', secondary: '#10b981', accent: '#f0fdf4', light: '#f7fee7' },
    purple: { primary: '#7c3aed', secondary: '#8b5cf6', accent: '#f5f3ff', light: '#faf7ff' },
    red: { primary: '#dc2626', secondary: '#ef4444', accent: '#fef2f2', light: '#fefefe' },
    orange: { primary: '#ea580c', secondary: '#f97316', accent: '#fff7ed', light: '#fffbf5' },
    pink: { primary: '#db2777', secondary: '#ec4899', accent: '#fdf2f8', light: '#fef7f3' },
    indigo: { primary: '#4f46e5', secondary: '#6366f1', accent: '#eef2ff', light: '#f8faff' },
    gray: { primary: '#374151', secondary: '#6b7280', accent: '#f9fafb', light: '#ffffff' }
  };

  const colors = themeColors[colorTheme as keyof typeof themeColors] || themeColors.indigo;

  return (
    <div className="bg-white shadow-xl" style={{ minHeight: '297mm', width: '210mm' }}>
      {/* Elegant Header with Gradient */}
      <div 
        className="text-white p-8 relative overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
          clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)'
        }}
      >
        <div className="relative z-10 flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2 tracking-wide">
              {data.personalInfo.fullName}
            </h1>
            <h2 className="text-xl mb-6 opacity-90 font-light">
              {data.personalInfo.jobTitle}
            </h2>
            
            {/* Elegant Contact Grid */}
            <div className="grid grid-cols-2 gap-4 text-sm opacity-90">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-4 bg-white rounded-full"></div>
                  <span>{data.personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-4 bg-white rounded-full"></div>
                  <span>{data.personalInfo.phone}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-4 bg-white rounded-full"></div>
                  <span>{data.personalInfo.address}</span>
                </div>
                {data.personalInfo.website && (
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-4 bg-white rounded-full"></div>
                    <span>{data.personalInfo.website}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Profile Image with Elegant Border */}
          {data.personalInfo.photo && (
            <div className="ml-8">
              <div className="relative">
                <div className="absolute inset-0 bg-white rounded-full transform rotate-6 scale-105"></div>
                <img
                  src={data.personalInfo.photo}
                  alt="صورة شخصية"
                  className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                />
              </div>
            </div>
          )}
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
          <div className="w-full h-full rounded-full bg-white transform scale-150"></div>
        </div>
        <div className="absolute bottom-0 left-0 w-20 h-20 opacity-10">
          <div className="w-full h-full rounded-full bg-white"></div>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-8 pt-6">
        {/* Professional Summary with Elegant Styling */}
        {data.personalInfo.summary && (
          <section className="mb-8">
            <div className="relative">
              <div 
                className="absolute left-0 top-0 w-1 h-full rounded-full"
                style={{ backgroundColor: colors.primary }}
              ></div>
              <div className="pl-6">
                <h3 className="text-xl font-semibold mb-4" style={{ color: colors.primary }}>
                  نبذة مهنية
                </h3>
                <p className="text-gray-700 leading-relaxed text-justify italic">
                  "{data.personalInfo.summary}"
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Two Column Layout */}
        <div className="grid grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="col-span-2 space-y-8">
            {/* Experience with Timeline Design */}
            {data.experiences.length > 0 && (
              <section>
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-3" style={{ color: colors.primary }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm"
                       style={{ backgroundColor: colors.primary }}>
                    💼
                  </div>
                  الخبرات المهنية
                </h3>
                <div className="relative">
                  <div 
                    className="absolute left-6 top-0 w-0.5 h-full"
                    style={{ backgroundColor: colors.accent }}
                  ></div>
                  <div className="space-y-8">
                    {data.experiences.map((exp, index) => (
                      <div key={index} className="relative flex items-start gap-6">
                        <div 
                          className="w-3 h-3 rounded-full border-4 border-white shadow-md flex-shrink-0 mt-2"
                          style={{ backgroundColor: colors.primary }}
                        ></div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">
                                {exp.title}
                              </h4>
                              <div className="text-gray-600 font-medium">
                                {exp.company}
                              </div>
                            </div>
                            <div 
                              className="px-3 py-1 rounded-full text-xs font-medium"
                              style={{ 
                                backgroundColor: colors.accent,
                                color: colors.primary
                              }}
                            >
                              {exp.startDate} - {exp.endDate}
                            </div>
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Education */}
            {data.education.length > 0 && (
              <section>
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-3" style={{ color: colors.primary }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm"
                       style={{ backgroundColor: colors.primary }}>
                    🎓
                  </div>
                  التعليم والمؤهلات
                </h3>
                <div className="space-y-4">
                  {data.education.map((edu, index) => (
                    <div key={index} className="p-4 rounded-lg" style={{ backgroundColor: colors.light }}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900">
                            {edu.degree}
                          </h4>
                          <div className="text-gray-600">
                            {edu.school}
                          </div>
                        </div>
                        <div 
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{ 
                            backgroundColor: colors.accent,
                            color: colors.primary
                          }}
                        >
                          {edu.startDate} - {edu.endDate}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Elegant Sidebar */}
          <div className="space-y-6">
            {/* Skills with Elegant Progress */}
            {data.skills.length > 0 && (
              <section className="p-6 rounded-lg" style={{ backgroundColor: colors.light }}>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: colors.primary }}>
                  <span className="text-lg">⭐</span>
                  المهارات
                </h3>
                <div className="space-y-4">
                  {data.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">
                          {skill.name}
                        </span>
                        <span className="text-xs" style={{ color: colors.primary }}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="relative">
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ 
                              width: `${skill.level}%`,
                              background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Languages with Elegant Tags */}
            {data.languages.length > 0 && (
              <section className="p-6 rounded-lg" style={{ backgroundColor: colors.light }}>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: colors.primary }}>
                  <span className="text-lg">🗣️</span>
                  اللغات
                </h3>
                <div className="space-y-3">
                  {data.languages.map((lang, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">
                        {lang.language}
                      </span>
                      <span 
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{ 
                          backgroundColor: colors.accent,
                          color: colors.primary
                        }}
                      >
                        {lang.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Elegant Quote Box */}
            <section className="p-6 rounded-lg relative overflow-hidden" style={{ backgroundColor: colors.primary }}>
              <div className="absolute top-0 right-0 text-6xl opacity-20 text-white">
                "
              </div>
              <div className="relative z-10">
                <h3 className="text-lg font-semibold mb-3 text-white">
                  المبادئ المهنية
                </h3>
                <div className="space-y-2 text-sm text-white opacity-90">
                  <div>• الالتزام بالتميز</div>
                  <div>• العمل الجماعي</div>
                  <div>• التطوير المستمر</div>
                  <div>• الابتكار والإبداع</div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}