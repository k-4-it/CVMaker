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
  customization?: TemplateCustomization;
}

export interface TemplateCustomization {
  color: string;
  font: string;
  spacing: number;
  cornerRadius: number;
  premium: boolean;
}

export type TemplateType = 'classic-1' | 'classic-2' | 'modern-1' | 'modern-2' | 'creative-1' | 'creative-2' | 'professional-1' | 'minimal-1' | 'elegant-1' | 'executive-pro' | 'creative-artist' | 'tech-innovator' | 'luxury-premium' | 'startup-founder' | 'academic-scholar' | 
  // Professional & Business
  'classic-pro' | 'executive-elite' | 'corporate-master' | 'business-premium' | 'modern-corporate' |
  // Creative & Artistic  
  'designer-portfolio' | 'artistic-vision' | 'creative-modern' | 'multimedia-artist' |
  // Technical & Programming
  'software-engineer' | 'data-scientist' | 'fullstack-dev' | 'devops-engineer' |
  // Academic & Research
  'researcher-pro' | 'professor-elite' | 'scientist-modern' | 'phd-candidate' |
  // Luxury & Elegant
  'royal-executive' | 'diamond-elite' | 'platinum-pro' | 'crystal-vision' |
  // Startup & Entrepreneurial
  'innovator-pro' | 'disruptor-elite' | 'venture-master' | 'tech-entrepreneur';

export type SectionType = 'templates' | 'personal' | 'experience' | 'education' | 'skills' | 'languages' | 'preview';

export interface CVState {
  data: CVData;
  selectedTemplate: TemplateType;
  currentSection: SectionType;
}
