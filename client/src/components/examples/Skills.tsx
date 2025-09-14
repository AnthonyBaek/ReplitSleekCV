import Skills from '../Skills';

export default function SkillsExample() {
  const mockSkills = [
    // Frontend
    { name: 'React', level: 95, category: 'Frontend' as const },
    { name: 'TypeScript', level: 90, category: 'Frontend' as const },
    { name: 'Next.js', level: 85, category: 'Frontend' as const },
    { name: 'Tailwind CSS', level: 88, category: 'Frontend' as const },
    { name: 'Vue.js', level: 75, category: 'Frontend' as const },
    
    // Backend
    { name: 'Node.js', level: 92, category: 'Backend' as const },
    { name: 'Express.js', level: 90, category: 'Backend' as const },
    { name: 'Python', level: 85, category: 'Backend' as const },
    { name: 'FastAPI', level: 80, category: 'Backend' as const },
    { name: 'GraphQL', level: 75, category: 'Backend' as const },
    
    // Database
    { name: 'PostgreSQL', level: 88, category: 'Database' as const },
    { name: 'MongoDB', level: 82, category: 'Database' as const },
    { name: 'Redis', level: 75, category: 'Database' as const },
    { name: 'Prisma', level: 85, category: 'Database' as const },
    
    // DevOps
    { name: 'Docker', level: 85, category: 'DevOps' as const },
    { name: 'AWS', level: 80, category: 'DevOps' as const },
    { name: 'Kubernetes', level: 70, category: 'DevOps' as const },
    { name: 'CI/CD', level: 82, category: 'DevOps' as const },
    
    // Tools
    { name: 'Git', level: 95, category: 'Tools' as const },
    { name: 'VS Code', level: 92, category: 'Tools' as const },
    { name: 'Figma', level: 75, category: 'Tools' as const },
    { name: 'Jira', level: 80, category: 'Tools' as const },
  ];

  return <Skills skills={mockSkills} />;
}