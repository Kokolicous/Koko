export interface Project {
  id: string;
  title: string;
  category: 'pm' | 'ba' | 'se';
  tags: string[];
  description: string;
  link?: string;
  linkLabel?: string;
}

export interface CaseStudy {
  id: string;
  label: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  date: string;
  description: string;
}

export interface Award {
  icon: string;
  title: string;
  description: string;
}

export interface Certification {
  title: string;
  issuer: string;
}
