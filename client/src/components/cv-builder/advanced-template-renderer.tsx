import { CVData } from '@/types/cv';
import { useLanguage } from '@/contexts/language-context';

interface AdvancedTemplateRendererProps {
  cvData: CVData;
  templateId: string;
  colorTheme?: string;
}

export function AdvancedTemplateRenderer({ cvData, templateId, colorTheme = 'blue' }: AdvancedTemplateRendererProps) {
  const { language } = useLanguage();

  const renderExecutivePro = () => (
    <div className={`bg-white shadow-2xl max-w-4xl mx-auto border-t-8 border-${colorTheme}-600`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header with sophisticated design */}
      <div className={`bg-gradient-to-r from-${colorTheme}-900 to-${colorTheme}-700 text-white p-8`}>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold">{cvData.personalInfo.fullName?.charAt(0)}</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">{cvData.personalInfo.fullName}</h1>
            <h2 className="text-xl text-gray-200 mb-4">{cvData.personalInfo.jobTitle}</h2>
            <div className="flex gap-4 text-sm">
              <span>{cvData.personalInfo.email}</span>
              <span>{cvData.personalInfo.phone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Executive summary */}
      <div className="p-8 bg-gray-50">
        <h3 className={`text-2xl font-bold mb-4 text-${colorTheme}-800 border-b-2 border-${colorTheme}-300 pb-2`}>
          {language === 'ar' ? 'الملخص التنفيذي' : 'Executive Summary'}
        </h3>
        <p className="text-gray-700 leading-relaxed text-lg">{cvData.personalInfo.summary}</p>
      </div>

      {/* Experience with advanced layout */}
      <div className="p-8">
        <h3 className={`text-2xl font-bold mb-6 text-${colorTheme}-800`}>
          {language === 'ar' ? 'الخبرات المهنية' : 'Professional Experience'}
        </h3>
        {cvData.experiences.map((exp, index) => (
          <div key={index} className="mb-8 relative pl-8 border-l-4 border-gray-300">
            <div className={`absolute -left-3 w-6 h-6 bg-${colorTheme}-600 rounded-full`}></div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h4 className="text-xl font-bold text-gray-800">{exp.jobTitle}</h4>
              <h5 className={`text-lg text-${colorTheme}-600 font-semibold`}>{exp.company}</h5>
              <p className="text-gray-600 mb-3">{exp.startDate} - {exp.endDate}</p>
              <p className="text-gray-700">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCreativeArtist = () => (
    <div className="bg-white shadow-2xl max-w-4xl mx-auto overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Creative header with gradient */}
      <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 text-white p-8 relative">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-yellow-200">
            {cvData.personalInfo.fullName}
          </h1>
          <h2 className="text-2xl mb-4 text-yellow-200">{cvData.personalInfo.jobTitle}</h2>
          <div className="flex gap-6 text-lg">
            <span className="bg-white/20 px-3 py-1 rounded-full">{cvData.personalInfo.email}</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">{cvData.personalInfo.phone}</span>
          </div>
        </div>
      </div>

      {/* Creative skills visualization */}
      <div className="p-8 bg-gradient-to-r from-indigo-50 to-purple-50">
        <h3 className="text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
          {language === 'ar' ? 'المهارات الإبداعية' : 'Creative Skills'}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[...cvData.skills.technical, ...cvData.skills.soft].map((skill, index) => (
            <div key={index} className="bg-white rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-center">
                <h4 className="font-bold text-gray-800">{skill.name}</h4>
                <div className="mt-2 bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full">
                  <div 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-full rounded-full"
                    style={{ width: `${skill.level === 'خبير' ? 100 : skill.level === 'متقدم' ? 80 : skill.level === 'متوسط' ? 60 : 40}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTechInnovator = () => (
    <div className="bg-gradient-to-br from-gray-900 to-blue-900 text-white shadow-2xl max-w-4xl mx-auto" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Tech header */}
      <div className="p-8 bg-gradient-to-r from-cyan-600 to-blue-600">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <span className="text-2xl">💻</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2 font-mono">{cvData.personalInfo.fullName}</h1>
            <h2 className="text-xl text-cyan-200 mb-4">{cvData.personalInfo.jobTitle}</h2>
            <div className="flex gap-4 text-sm bg-black/20 p-2 rounded font-mono">
              <span>📧 {cvData.personalInfo.email}</span>
              <span>📱 {cvData.personalInfo.phone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tech skills grid */}
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-6 text-cyan-400 font-mono">
          {language === 'ar' ? '> المهارات التقنية' : '> Technical Skills'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cvData.skills.technical.map((skill, index) => (
            <div key={index} className="bg-gray-800 border border-cyan-500/30 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="font-mono text-cyan-300">{skill.name}</span>
                <span className="text-xs bg-cyan-600 px-2 py-1 rounded">{skill.level}</span>
              </div>
              <div className="mt-2 bg-gray-700 h-2 rounded">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded"
                  style={{ width: `${skill.level === 'خبير' ? 100 : skill.level === 'متقدم' ? 80 : skill.level === 'متوسط' ? 60 : 40}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderLuxuryPremium = () => (
    <div className="bg-gradient-to-br from-yellow-50 to-amber-50 shadow-2xl max-w-4xl mx-auto border-8 border-double border-yellow-600" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Luxury header */}
      <div className="bg-gradient-to-r from-yellow-600 to-amber-600 text-white p-10 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-amber-400/20"></div>
        <div className="relative z-10 text-center">
          <div className="w-32 h-32 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/30">
            <span className="text-4xl">👑</span>
          </div>
          <h1 className="text-5xl font-serif font-bold mb-3 text-shadow-lg">{cvData.personalInfo.fullName}</h1>
          <h2 className="text-2xl text-yellow-100 mb-6 font-serif italic">{cvData.personalInfo.jobTitle}</h2>
          <div className="flex justify-center gap-8 text-lg">
            <span className="bg-white/20 px-4 py-2 rounded-full">{cvData.personalInfo.email}</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">{cvData.personalInfo.phone}</span>
          </div>
        </div>
      </div>

      {/* Elegant content */}
      <div className="p-10">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-serif font-bold text-yellow-800 mb-4">
            {language === 'ar' ? 'الملف الشخصي' : 'Professional Profile'}
          </h3>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 to-amber-600 mx-auto mb-6"></div>
          <p className="text-gray-700 text-lg leading-relaxed font-serif">{cvData.personalInfo.summary}</p>
        </div>
      </div>
    </div>
  );

  const renderStartupFounder = () => (
    <div className="bg-white shadow-2xl max-w-4xl mx-auto border-l-8 border-green-500" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Startup header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-8">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-3xl">🚀</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">{cvData.personalInfo.fullName}</h1>
            <h2 className="text-xl text-green-200 mb-4">{cvData.personalInfo.jobTitle}</h2>
            <div className="flex gap-4 text-sm">
              <span className="bg-green-500/30 px-3 py-1 rounded-full">{cvData.personalInfo.email}</span>
              <span className="bg-green-500/30 px-3 py-1 rounded-full">{cvData.personalInfo.phone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vision section */}
      <div className="p-8 bg-green-50">
        <h3 className="text-2xl font-bold mb-4 text-green-800">
          {language === 'ar' ? 'الرؤية والأهداف' : 'Vision & Goals'}
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed">{cvData.personalInfo.summary}</p>
      </div>
    </div>
  );

  const renderAcademicScholar = () => (
    <div className="bg-white shadow-2xl max-w-4xl mx-auto border-t-4 border-indigo-600" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Academic header */}
      <div className="bg-gradient-to-r from-indigo-800 to-purple-800 text-white p-8">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">🎓</span>
          </div>
          <h1 className="text-4xl font-serif font-bold mb-2">{cvData.personalInfo.fullName}</h1>
          <h2 className="text-xl text-indigo-200 mb-4">{cvData.personalInfo.jobTitle}</h2>
          <div className="flex justify-center gap-6 text-sm">
            <span>{cvData.personalInfo.email}</span>
            <span>{cvData.personalInfo.phone}</span>
          </div>
        </div>
      </div>

      {/* Academic content */}
      <div className="p-8">
        <h3 className="text-2xl font-serif font-bold mb-6 text-indigo-800 text-center">
          {language === 'ar' ? 'المؤهلات الأكاديمية' : 'Academic Qualifications'}
        </h3>
        {cvData.education.map((edu, index) => (
          <div key={index} className="mb-6 p-6 bg-indigo-50 rounded-lg border-l-4 border-indigo-600">
            <h4 className="text-lg font-bold text-gray-800">{edu.degree}</h4>
            <h5 className="text-indigo-600 font-semibold">{edu.institution}</h5>
            <p className="text-gray-600">{edu.graduationYear}</p>
          </div>
        ))}
      </div>
    </div>
  );

  // Template selector
  switch (templateId) {
    case 'executive-pro':
      return renderExecutivePro();
    case 'creative-artist':
      return renderCreativeArtist();
    case 'tech-innovator':
      return renderTechInnovator();
    case 'luxury-premium':
      return renderLuxuryPremium();
    case 'startup-founder':
      return renderStartupFounder();
    case 'academic-scholar':
      return renderAcademicScholar();
    default:
      return <div className="p-8 text-center text-gray-500">القالب المتقدم غير متوفر حالياً</div>;
  }
}

export default AdvancedTemplateRenderer;