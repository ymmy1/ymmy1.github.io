export interface SkillGroup {
  label: string;
  items: string[];
}

// Mirrors the skills on the résumé, plus the AI tools the site already listed.
export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Vue', 'Nuxt', 'Redux', 'Vite', 'Tailwind', 'SCSS', 'HTML', 'CSS'],
  },
  {
    label: 'Backend & cloud',
    items: ['Node.js', 'Python', 'Django', 'REST APIs', 'Firebase', 'Cloudflare Workers', 'AWS', 'GCP', 'Terraform', 'Docker', 'CI/CD'],
  },
  {
    label: 'Data',
    items: ['PostgreSQL', 'MongoDB', 'Firestore', 'Cloudflare D1', 'MySQL', 'SQLite'],
  },
  {
    label: 'Testing & tools',
    items: ['Cypress', 'Jest', 'Git', 'GitHub', 'Figma', 'Jira', 'Claude Code', 'Copilot'],
  },
  {
    label: 'Other',
    items: ['Square and Stripe payments', 'Amazon SES', 'Accessibility', 'Performance', 'Responsive design'],
  },
];
