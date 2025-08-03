import { CVData } from '@/types/cv';
import { Camera, Phone, Mail, MapPin } from 'lucide-react';

interface ClassicTemplateProps {
  data: CVData;
  variant: 'classic-1' | 'classic-2';
}

export default function ClassicTemplate({ data, variant }: ClassicTemplateProps) {
  const { personalInfo, experiences, education, skills, languages } = data;

  if (variant === 'classic-2') {
    // Classic Template 2 - Centered layout
    return (
      <div className="bg-white">
        {/* Header */}
        <div className="text-center p-8 bg-primary text-white">
          <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden">
            {personalInfo.profileImage ? (
              <img src={personalInfo.profileImage} alt="صورة شخصية" className="w-full h-full object-cover" />
            ) : (
              <Camera className="h-12 w-12 text-white opacity-50" />
            )}
          </div>
          <h1 className="text-3xl font-bold mb-2">{personalInfo.fullName || 'الاسم الكامل'}</h1>
          <h2 className="text-xl mb-4 opacity-90">{personalInfo.jobTitle || 'المسمى الوظيفي'}</h2>
          <div className="space-y-2 text-sm">
            {personalInfo.email && (
              <div className="flex items-center justify-center">
                <Mail className="w-4 h-4 ml-3" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center justify-center">
                <Phone className="w-4 h-4 ml-3" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.address && (
              <div className="flex items-center justify-center">
                <MapPin className="w-4 h-4 ml-3" />
                <span>{personalInfo.address}</span>
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-8">
          {personalInfo.summary && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
                نبذة شخصية
              </h3>
              <p className="text-gray-700 leading-relaxed text-center">{personalInfo.summary}</p>
            </div>
          )}

          {experiences.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
                الخبرات العملية
              </h3>
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="text-center">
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
            <div className="mb-8">
              <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
                التعليم
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="text-center">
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

          {(skills.technical.length > 0 || skills.soft.length > 0) && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
                المهارات
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.technical.length > 0 && (
                  <div className="text-center">
                    <h4 className="font-medium text-gray-800 mb-2">المهارات التقنية</h4>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {skills.technical.map((skill) => (
                        <span key={skill.id} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {skills.soft.length > 0 && (
                  <div className="text-center">
                    <h4 className="font-medium text-gray-800 mb-2">المهارات الشخصية</h4>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {skills.soft.map((skill) => (
                        <span key={skill.id} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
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
              <div className="flex flex-wrap gap-2 justify-center">
                {languages.map((lang) => (
                  <span key={lang.id} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                    {lang.name} - {lang.level}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Classic Template 1 - Default layout
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-primary text-white p-8">
        <div className="flex items-center">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{personalInfo.fullName || 'الاسم الكامل'}</h1>
            <h2 className="text-xl mb-4 opacity-90">{personalInfo.jobTitle || 'المسمى الوظيفي'}</h2>
            <div className="space-y-2 text-sm">
              {personalInfo.email && (
                <div className="flex items-center">
                  <Mail className="w-4 h-4 ml-3" />
                  <span>{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center">
                  <Phone className="w-4 h-4 ml-3" />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.address && (
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 ml-3" />
                  <span>{personalInfo.address}</span>
                </div>
              )}
            </div>
          </div>
          <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full mr-6 flex items-center justify-center overflow-hidden">
            {personalInfo.profileImage ? (
              <img src={personalInfo.profileImage} alt="صورة شخصية" className="w-full h-full object-cover" />
            ) : (
              <Camera className="h-12 w-12 text-white opacity-50" />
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
                <div key={exp.id} className="border-r-4 border-primary pr-4">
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
          <div className="mb-8">
            <h3 className="text-lg font-bold text-primary mb-3 cv-section-divider">
              التعليم
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="border-r-4 border-primary pr-4">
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
                      <span key={skill.id} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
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
                      <span key={skill.id} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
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
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span key={lang.id} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                  {lang.name} - {lang.level}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
