export interface Skill {
  id: string;
  name: string;
  category: 'engineering' | 'programming' | 'design';
  level: number; // 0 to 100
  description: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string[];
  type: 'autonomous' | 'manufacturing';
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  department?: string;
  highlights?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  type: 'award' | 'license' | 'challenge';
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  aspectClass: string; // Tailwind aspect ratio class for masonry variations
  specs: { label: string; value: string }[];
  tags: string[];
}

