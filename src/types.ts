export interface Project {
  title: string;
  description: string;
  techStack: string[];
  date: string;
  details?: string[];
  link?: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  date: string;
  description: string[];
}

export interface Skill {
  category: string;
  items: string[];
}
