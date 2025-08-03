import { CVData } from '@/types/cv';
import { Camera, Phone, Mail, MapPin } from 'lucide-react';

interface CreativeTemplateProps {
  data: CVData;
  variant: 'creative-1' | 'creative-2';
}

export default function CreativeTemplate({ data, variant }: CreativeTemplateProps) {
  const { personalInfo, experiences, education, skills, languages } = data;

  if (variant === 'creative-2') {
    // Creative Template 2 - Warm colors layout
    return (
      <div className="bg-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white p-8 rounded-b-3xl">
          <div className="flex items-center">
            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-2xl ml-6 flex items-center justify-center overflow-hidden">
              {personalInfo.profileImage ? (
                <img src={personalInfo.profileImage} alt="صورة شخصية" className="w-full h-full object-cover rounded-2xl" />
              ) : (
                <Camera className="h-8 w-8 text-white opacity-70" />
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">{personalInfo.fullName || 'الاسم الكامل'}</h1>
              <h2 className="text-lg opacity-90 mb-3">{personalInfo.jobTitle || 'المسمى الوظيفي'}</h2>
              <div className="flex flex-wrap gap-4 text-sm">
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
        </div>

        {/* Body */}
        <div className="p-8">
          {personalInfo.summary && (
            <div className="mb-8 bg-orange-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-orange-800 mb-3">
                نبذة شخصية
              </h3>
              <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              {experiences.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-orange-600 mb-4 flex items-center">
                    <div className="w-3 h-8 bg-orange-400 rounded-full ml-3"></div>
                    الخبرات العملية
                  </h3>
                  <div className="space-y-4">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="bg-orange-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-800">{exp.title}</h4>
                        <p className="text-orange-600 text-sm font-medium mb-1">{exp.company}</p>
                        <p className="text-xs bg-orange-200 text-orange-800 inline-block px-2 py-1 rounded-full mb-2">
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
                  <h3 className="text-lg font-bold text-orange-600 mb-4 flex items-center">
                    <div className="w-3 h-8 bg-orange-400 rounded-full ml-3"></div>
                    التعليم
                  </h3>
                  <div className="space-y-4">
                    {education.map((edu) => (
                      <div key={edu.id} className="bg-orange-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-800">{edu.degree}</h4>
                        <p className="text-orange-600 text-sm font-medium mb-1">{edu.institution}</p>
                        <p className="text-xs bg-orange-200 text-orange-800 inline-block px-2 py-1 rounded-full">
                          {edu.graduationYear}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              {(skills.technical.length > 0 || skills.soft.length > 0) && (
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-orange-600 mb-4 flex items-center">
                    <div className="w-3 h-8 bg-orange-400 rounded-full ml-3"></div>
                    المهارات
                  </h3>
                  {skills.technical.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-800 mb-2">المهارات التقنية</h4>
                      <div className="flex flex-wrap gap-2">
                        {skills.technical.map((skill) => (
                          <span key={skill.id} className="bg-gradient-to-r from-orange-200 to-red-200 text-orange-800 px-3 py-1 rounded-full text-xs">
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
                          <span key={skill.id} className="bg-gradient-to-r from-red-200 to-pink-200 text-red-800 px-3 py-1 rounded-full text-xs">
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {languages.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-orange-600 mb-4 flex items-center">
                    <div className="w-3 h-8 bg-orange-400 rounded-full ml-3"></div>
                    اللغات
                  </h3>
                  <div className="space-y-2">
                    {languages.map((lang) => (
                      <div key={lang.id} className="bg-orange-50 rounded-lg p-3">
                        <span className="font-medium text-gray-800">{lang.name}</span>
                        <span className="block text-xs text-orange-600">{lang.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Creative Template 1 - Default creative layout with gradient
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-8 rounded-b-2xl">
        <div className="flex items-center">
          <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full ml-6 flex items-center justify-center overflow-hidden">
            {personalInfo.profileImage ? (
              <img src={personalInfo.profileImage} alt="صورة شخصية" className="w-full h-full object-cover" />
            ) : (
              <Camera className="h-8 w-8 text-white opacity-70" />
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">{personalInfo.fullName || 'الاسم الكامل'}</h1>
            <h2 className="text-lg opacity-90 mb-3">{personalInfo.jobTitle || 'المسمى الوظيفي'}</h2>
            <div className="flex flex-wrap gap-4 text-sm">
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
      </div>

      {/* Body */}
      <div className="p-8">
        {personalInfo.summary && (
          <div className="mb-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-purple-800 mb-3">
              نبذة شخصية
            </h3>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            {experiences.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-bold text-purple-600 mb-4 flex items-center">
                  <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full ml-3"></div>
                  الخبرات العملية
                </h3>
                <div className="space-y-4">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-800">{exp.title}</h4>
                      <p className="text-purple-600 text-sm font-medium mb-1">{exp.company}</p>
                      <p className="text-xs bg-purple-200 text-purple-800 inline-block px-2 py-1 rounded-full mb-2">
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
                <h3 className="text-lg font-bold text-purple-600 mb-4 flex items-center">
                  <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full ml-3"></div>
                  التعليم
                </h3>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-800">{edu.degree}</h4>
                      <p className="text-purple-600 text-sm font-medium mb-1">{edu.institution}</p>
                      <p className="text-xs bg-purple-200 text-purple-800 inline-block px-2 py-1 rounded-full">
                        {edu.graduationYear}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            {(skills.technical.length > 0 || skills.soft.length > 0) && (
              <div className="mb-8">
                <h3 className="text-lg font-bold text-purple-600 mb-4 flex items-center">
                  <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full ml-3"></div>
                  المهارات
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {skills.technical.length > 0 && (
                    <div className="bg-yellow-100 rounded-xl p-4">
                      <h4 className="font-medium text-yellow-800 mb-2">التقنية</h4>
                      <div className="space-y-1">
                        {skills.technical.map((skill) => (
                          <div key={skill.id} className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded text-xs">
                            {skill.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {skills.soft.length > 0 && (
                    <div className="bg-blue-100 rounded-xl p-4">
                      <h4 className="font-medium text-blue-800 mb-2">الشخصية</h4>
                      <div className="space-y-1">
                        {skills.soft.map((skill) => (
                          <div key={skill.id} className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-xs">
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
              <div>
                <h3 className="text-lg font-bold text-purple-600 mb-4 flex items-center">
                  <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full ml-3"></div>
                  اللغات
                </h3>
                <div className="space-y-3">
                  {languages.map((lang) => (
                    <div key={lang.id} className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-3">
                      <span className="font-medium text-gray-800">{lang.name}</span>
                      <span className="block text-xs text-purple-600">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
