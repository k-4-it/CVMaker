import { useState, useCallback } from 'react';
import { CVData, CVState, TemplateType, SectionType, PersonalInfo, Experience, Education, Skill, Language } from '@/types/cv';

const initialPersonalInfo: PersonalInfo = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  address: '',
  website: '',
  summary: '',
};

const initialCVData: CVData = {
  personalInfo: initialPersonalInfo,
  experiences: [],
  education: [],
  skills: {
    technical: [],
    soft: [],
  },
  languages: [],
};

export function useCVData() {
  const [cvState, setCvState] = useState<CVState>({
    data: initialCVData,
    selectedTemplate: 'classic-1',
    currentSection: 'templates',
  });

  const updatePersonalInfo = useCallback((personalInfo: Partial<PersonalInfo>) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        personalInfo: { ...prev.data.personalInfo, ...personalInfo },
      },
    }));
  }, []);

  const addExperience = useCallback((experience: Omit<Experience, 'id'>) => {
    const newExperience: Experience = {
      ...experience,
      id: Date.now().toString(),
    };
    
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        experiences: [...prev.data.experiences, newExperience],
      },
    }));
  }, []);

  const updateExperience = useCallback((id: string, updates: Partial<Experience>) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        experiences: prev.data.experiences.map(exp => 
          exp.id === id ? { ...exp, ...updates } : exp
        ),
      },
    }));
  }, []);

  const removeExperience = useCallback((id: string) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        experiences: prev.data.experiences.filter(exp => exp.id !== id),
      },
    }));
  }, []);

  const addEducation = useCallback((education: Omit<Education, 'id'>) => {
    const newEducation: Education = {
      ...education,
      id: Date.now().toString(),
    };
    
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        education: [...prev.data.education, newEducation],
      },
    }));
  }, []);

  const updateEducation = useCallback((id: string, updates: Partial<Education>) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        education: prev.data.education.map(edu => 
          edu.id === id ? { ...edu, ...updates } : edu
        ),
      },
    }));
  }, []);

  const removeEducation = useCallback((id: string) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        education: prev.data.education.filter(edu => edu.id !== id),
      },
    }));
  }, []);

  const addSkill = useCallback((type: 'technical' | 'soft', skill: Omit<Skill, 'id'>) => {
    const newSkill: Skill = {
      ...skill,
      id: Date.now().toString(),
    };
    
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        skills: {
          ...prev.data.skills,
          [type]: [...prev.data.skills[type], newSkill],
        },
      },
    }));
  }, []);

  const updateSkill = useCallback((type: 'technical' | 'soft', id: string, updates: Partial<Skill>) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        skills: {
          ...prev.data.skills,
          [type]: prev.data.skills[type].map(skill => 
            skill.id === id ? { ...skill, ...updates } : skill
          ),
        },
      },
    }));
  }, []);

  const removeSkill = useCallback((type: 'technical' | 'soft', id: string) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        skills: {
          ...prev.data.skills,
          [type]: prev.data.skills[type].filter(skill => skill.id !== id),
        },
      },
    }));
  }, []);

  const addLanguage = useCallback((language: Omit<Language, 'id'>) => {
    const newLanguage: Language = {
      ...language,
      id: Date.now().toString(),
    };
    
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        languages: [...prev.data.languages, newLanguage],
      },
    }));
  }, []);

  const updateLanguage = useCallback((id: string, updates: Partial<Language>) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        languages: prev.data.languages.map(lang => 
          lang.id === id ? { ...lang, ...updates } : lang
        ),
      },
    }));
  }, []);

  const removeLanguage = useCallback((id: string) => {
    setCvState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        languages: prev.data.languages.filter(lang => lang.id !== id),
      },
    }));
  }, []);

  const setSelectedTemplate = useCallback((template: TemplateType) => {
    setCvState(prev => ({ ...prev, selectedTemplate: template }));
  }, []);

  const setCurrentSection = useCallback((section: SectionType) => {
    setCvState(prev => ({ ...prev, currentSection: section }));
  }, []);

  return {
    cvState,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addLanguage,
    updateLanguage,
    removeLanguage,
    setSelectedTemplate,
    setCurrentSection,
  };
}
