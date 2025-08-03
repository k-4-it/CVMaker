import { CVData } from '@/types/cv';
import { Camera, Phone, Mail, MapPin } from 'lucide-react';

interface ModernTemplateProps {
  data: CVData;
  variant: 'modern-1' | 'modern-2';
}

export default function ModernTemplate({ data, variant }: ModernTemplateProps) {
  const { personalInfo, experiences, education, skills, languages } = data;

  if (variant === 'modern-2') {
    // Modern Template 2 - Two column layout
    return (
      <div className="bg-white flex">
        {/* Sidebar */}
        <div className="w-1/3 bg-primary text-white p-6">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden">
              {personalInfo.profileImage ? (
                <img src={personalInfo.profileImage} alt="صورة شخصية" className="w-full h-full object-cover" />
              ) : (
                <Camera className="h-8 w-8 text-white opacity-50" />
              )}
            </div>
            <h1 className="text-xl font-bold mb-2">{personalInfo.fullName || 'الاسم الكامل'}</h1>
            <p className="text-sm opacity-90">{personalInfo.jobTitle || 'المسمى الوظيفي'}</p>
          </div>

          <div className="space-y-4 text-sm">
            {personalInfo.email && (
              <div className="flex items-center">
                <Mail className="w-4 h-4 ml-2" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center">
                <Phone className="w-4 h-4 ml-2" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.address && (
              <div className="flex items-center">
                <MapPin className="w-4 h-4 ml-2" />
                <span>{personalInfo.address}</span>
              </div>
            )}
          </div>

          {(skills.technical.length > 0 || skills.soft.length > 0) && (
            <div className="mt-8">
              <h3 className="text-lg font-bold mb-4 border-b border-white border-opacity-30 pb-2">
                المهارات
              </h3>
              <div className="space-y-4">
                {skills.technical.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">التقنية</h4>
                    <div className="space-y-1">
                      {skills.technical.map((skill) => (
                        <div key={skill.id} className="text-sm">
                          {skill.name}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {skills.soft.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">الشخصية</h4>
                    <div className="space-y-1">
                      {skills.soft.map((skill) => (
                        <div key={skill.id} className="text-sm">
                          {skill.name}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {languages.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-bold mb-4 border-b border-white border-opacity-30 pb-2">
                اللغات
              </h3>
              <div className="space-y-2">
                {languages.map((lang) => (
                  <div key={lang.id} className="text-sm">
                    <span className="font-medium">{lang.name}</span>
                    <span className="block text-xs opacity-80">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {personalInfo.summary && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
                نبذة شخصية
              </h3>
              <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
            </div>
          )}

          {experiences.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
                الخبرات العملية
              </h3>
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="border-r-4 border-green-500 pr-4">
                    <h4 className="font-semibold text-gray-800">{exp.title}</h4>
                    <p className="text-gray-600 text-sm mb-1">{exp.company}</p>
                    <p className="text-xs bg-gray-100 text-gray-600 inline-block px-2 py-1 rounded mb-2">
                      {exp.startDate} - {exp.isCurrent ? 'حتى الآن' : exp.endDate}
                    </p>
                    {exp.description && (
                      <p className="text-sm text-gray-700">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {education.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
                التعليم
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="border-r-4 border-green-500 pr-4">
                    <h4 className="font-semibold text-gray-800">{edu.degree}</h4>
                    <p className="text-gray-600 text-sm mb-1">{edu.institution}</p>
                    <p className="text-xs bg-gray-100 text-gray-600 inline-block px-2 py-1 rounded">
                      {edu.graduationYear}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Modern Template 1 - Default modern layout
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="flex items-center p-8 border-b-2 border-gray-200">
        <div className="w-20 h-20 bg-gray-300 rounded-full ml-6 flex items-center justify-center overflow-hidden">
          {personalInfo.profileImage ? (
            <img src={personalInfo.profileImage} alt="صورة شخصية" className="w-full h-full object-cover" />
          ) : (
            <Camera className="h-8 w-8 text-gray-500" />
          )}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {personalInfo.fullName || 'الاسم الكامل'}
          </h1>
          <h2 className="text-lg text-gray-600 mb-3">
            {personalInfo.jobTitle || 'المسمى الوظيفي'}
          </h2>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            {personalInfo.email && (
              <div className="flex items-center">
                <Mail className="w-4 h-4 ml-2" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center">
                <Phone className="w-4 h-4 ml-2" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.address && (
              <div className="flex items-center">
                <MapPin className="w-4 h-4 ml-2" />
                <span>{personalInfo.address}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-8">
        {personalInfo.summary && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
              نبذة شخصية
            </h3>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </div>
        )}

        {experiences.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
              الخبرات العملية
            </h3>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="border-r-4 border-green-500 pr-4">
                  <h4 className="font-semibold text-gray-800">{exp.title}</h4>
                  <p className="text-gray-600 text-sm mb-1">{exp.company}</p>
                  <p className="text-xs bg-green-100 text-green-800 inline-block px-2 py-1 rounded mb-2">
                    {exp.startDate} - {exp.isCurrent ? 'حتى الآن' : exp.endDate}
                  </p>
                  {exp.description && (
                    <p className="text-sm text-gray-700">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
              التعليم
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="border-r-4 border-green-500 pr-4">
                  <h4 className="font-semibold text-gray-800">{edu.degree}</h4>
                  <p className="text-gray-600 text-sm mb-1">{edu.institution}</p>
                  <p className="text-xs bg-green-100 text-green-800 inline-block px-2 py-1 rounded">
                    {edu.graduationYear}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(skills.technical.length > 0 || skills.soft.length > 0) && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
              المهارات
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skills.technical.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">المهارات التقنية</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.technical.map((skill) => (
                      <span key={skill.id} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {skills.soft.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">المهارات الشخصية</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.soft.map((skill) => (
                      <span key={skill.id} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {languages.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
              اللغات
            </h3>
            <div className="flex flex-wrap gap-3">
              {languages.map((lang) => (
                <div key={lang.id} className="bg-gray-100 px-4 py-2 rounded-lg">
                  <span className="font-medium text-gray-800">{lang.name}</span>
                  <span className="block text-xs text-gray-600">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
