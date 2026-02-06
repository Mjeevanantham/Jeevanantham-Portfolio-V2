export interface Project {
  title: string;
  description: string;
  href?: string;
  tags: string[];
}

export const projects: Project[] = [
  { title: 'Project One', description: 'A showcase project.', tags: ['Astro', 'Tailwind'], href: '#' },
  { title: 'Project Two', description: 'Another great project.', tags: ['TypeScript', 'API'], href: '#' },
  { title: 'Project Three', description: 'Third project example.', tags: ['Full-stack'], href: '#' },
];
