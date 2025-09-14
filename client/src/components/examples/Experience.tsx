import Experience from '../Experience';

export default function ExperienceExample() {
  const mockExperiences = [
    {
      company: "TechForward Inc.",
      position: "Senior Software Engineer",
      location: "San Francisco, CA",
      startDate: "Jan 2022",
      endDate: undefined,
      description: "Lead a cross-functional team of 5 developers in building scalable microservices architecture. Architect and implement cloud-native solutions serving 2M+ daily active users.",
      achievements: [
        "Reduced system response time by 40% through optimization of database queries and caching strategies",
        "Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes",
        "Led migration from monolith to microservices architecture serving 2M+ daily users",
        "Mentored 3 junior developers and established code review best practices"
      ],
      technologies: ["React", "Node.js", "TypeScript", "AWS", "Docker", "PostgreSQL", "Redis", "Kubernetes"]
    },
    {
      company: "StartupXYZ",
      position: "Full Stack Developer",
      location: "Remote",
      startDate: "Jun 2020",
      endDate: "Dec 2021",
      description: "Developed end-to-end web applications from concept to deployment. Collaborated directly with product managers and designers to create user-centric solutions.",
      achievements: [
        "Built MVP that acquired 10K+ users within first 3 months of launch",
        "Implemented real-time chat feature handling 1000+ concurrent users",
        "Designed and developed REST APIs serving mobile and web applications",
        "Reduced app bundle size by 35% through code splitting and optimization"
      ],
      technologies: ["Vue.js", "Express.js", "MongoDB", "Socket.io", "JavaScript", "CSS3", "Git"]
    },
    {
      company: "Digital Solutions Corp",
      position: "Junior Software Developer",
      location: "Austin, TX",
      startDate: "Aug 2018",
      endDate: "May 2020",
      description: "Developed responsive web applications and maintained legacy systems. Collaborated with senior developers to deliver high-quality software solutions.",
      achievements: [
        "Refactored legacy jQuery codebase to modern React components",
        "Implemented automated testing suite increasing code coverage from 20% to 85%",
        "Optimized database performance reducing query execution time by 25%",
        "Contributed to open-source projects and internal developer tools"
      ],
      technologies: ["React", "JavaScript", "PHP", "MySQL", "HTML5", "CSS3", "jQuery", "Bootstrap"]
    }
  ];

  return <Experience experiences={mockExperiences} />;
}