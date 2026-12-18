export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface Profile {
  name: string;
  monogram: string;
  headline: string;
  intro: string;
  open_to: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  photo_url: string | null;
  quick_facts: string[];
  languages: LanguageItem[];
}

export interface Teaching {
  role: string;
  course: string;
  institution: string;
  period: string;
  bullets: string[];
  courses_can_teach: string[];
  academic_capabilities: string[];
  teaching_philosophy: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  label: 'Undergraduate thesis' | 'Research project';
  institution: string | null;
  problem: string;
  approach: string;
  evaluation: string;
  stack: string[];
  github_url: string | null;
}

export interface ResearchSection {
  items: ResearchItem[];
  interests: string[];
}

export type ProjectCategory = 'Research' | 'Backend & APIs' | 'Full-stack' | 'Systems';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  label: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
  live_url: string | null;
  github_url: string | null;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  grade: string | null;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface PortfolioContent {
  profile: Profile;
  about: string;
  teaching: Teaching;
  research: ResearchSection;
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
}

export interface PhoneContactResponse {
  phones: string[];
}
