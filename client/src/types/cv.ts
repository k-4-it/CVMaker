export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  summary: string;
  profileImage?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  graduationYear: number;
  gpa?: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 'مبتدئ' | 'متوسط' | 'متقدم' | 'خبير';
}

export interface Language {
  id: string;
  name: string;
  level: 'مبتدئ' | 'متوسط' | 'متقدم' | 'محترف' | 'لغة أم';
}

export interface CVData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: {
    technical: Skill[];
    soft: Skill[];
  };
  languages: Language[];
  colorTheme?: string;
}

export type TemplateType = 'classic-1' | 'classic-2' | 'modern-1' | 'modern-2' | 'creative-1' | 'creative-2' | 'professional-1' | 'minimal-1' | 'elegant-1' | 'executive-pro' | 'creative-artist' | 'tech-innovator' | 'luxury-premium' | 'startup-founder' | 'academic-scholar';

export type SectionType = 'templates' | 'personal' | 'experience' | 'education' | 'skills' | 'languages' | 'preview';

export interface CVState {
  data: CVData;
  selectedTemplate: TemplateType;
  currentSection: SectionType;
}
