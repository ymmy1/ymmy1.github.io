import type { ReactNode } from 'react';

export type Theme = 'japan' | 'minimal';

export interface Language {
  name: string;
  width: string;
  summary: string;
}

export interface ProjectLink {
  name: string;
  url: string;
  icon: ReactNode;
}

export interface Project {
  name: string;
  desc: string;
  img: string;
  imgOpen: string;
  content: ReactNode;
  languages: Language[];
  links: ProjectLink[];
  labelClass?: 'new_project' | 'favorite_project';
}
