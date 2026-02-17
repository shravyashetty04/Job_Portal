export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  school: string;
  dates: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  company: string;
  dates: string;
  description: string;
  bullets?: string[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillsData {
  technical: string[];
  soft: string[];
  tools: string[];
}

export interface LinksData {
  github?: string;
  linkedin?: string;
}

export type ResumeTemplate = 'classic' | 'modern' | 'minimal';

export type ColorTheme = 'teal' | 'navy' | 'burgundy' | 'forest' | 'charcoal';

export interface ResumeData {
  personal: PersonalInfo;
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillsData;
  links: LinksData;
}
