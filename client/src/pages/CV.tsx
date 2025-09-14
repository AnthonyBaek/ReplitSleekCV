import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function CV() {
  // Mock data - todo: remove mock functionality when implementing real data
  const sections = [
    { id: 'hero', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  const personalInfo = {
    name: "Alex Johnson",
    title: "Senior Software Engineer",
    bio: "Passionate full-stack developer with 6+ years of experience building scalable web applications and leading development teams. Specialized in React, Node.js, and cloud architecture with a track record of delivering high-impact solutions.",
    location: "San Francisco, CA",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    github: "github.com/alexjohnson",
    linkedin: "linkedin.com/in/alexjohnson"
  };

  const skills = [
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

  const experiences = [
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

  const education = [
    {
      institution: "Stanford University",
      degree: "Master of Science",
      field: "Computer Science",
      location: "Stanford, CA",
      startDate: "Sep 2016",
      endDate: "Jun 2018",
      gpa: "3.8/4.0",
      achievements: [
        "Teaching Assistant for CS106A - Programming Methodology",
        "Research in Machine Learning and Natural Language Processing",
        "Published paper on 'Scalable Web Architecture Patterns' in ACM Conference",
        "Dean's List for Academic Excellence (2017, 2018)"
      ],
      relevantCourses: [
        "Algorithms & Data Structures",
        "Database Systems",
        "Software Engineering",
        "Machine Learning",
        "Computer Networks",
        "Web Development"
      ]
    },
    {
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Electrical Engineering & Computer Science",
      location: "Berkeley, CA",
      startDate: "Aug 2012",
      endDate: "May 2016",
      gpa: "3.7/4.0",
      achievements: [
        "Graduated Magna Cum Laude",
        "President of Computer Science Student Association",
        "Winner of Berkeley Hackathon 2015 - Best Mobile Application",
        "Volunteer tutor for underrepresented students in STEM"
      ],
      relevantCourses: [
        "Object-Oriented Programming",
        "Computer Architecture",
        "Operating Systems",
        "Discrete Mathematics",
        "Linear Algebra",
        "Statistics & Probability"
      ]
    }
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Modern full-stack e-commerce solution with real-time inventory management",
      longDescription: "Built a comprehensive e-commerce platform featuring user authentication, product catalog, shopping cart, and payment processing.",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Redis", "Docker"],
      liveUrl: "https://ecommerce-demo.com",
      githubUrl: "https://github.com/alexjohnson/ecommerce-platform",
      highlights: [
        "Real-time inventory tracking across multiple warehouses",
        "Integrated Stripe payment processing with webhooks",
        "Admin dashboard with analytics and reporting",
        "Mobile-responsive design with PWA capabilities"
      ]
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates and team features",
      longDescription: "Developed a comprehensive task management application with drag-and-drop boards, real-time collaboration, and advanced filtering.",
      technologies: ["Vue.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS"],
      liveUrl: "https://taskflow-app.com",
      githubUrl: "https://github.com/alexjohnson/taskflow",
      highlights: [
        "Drag-and-drop Kanban board interface",
        "Real-time collaboration with multiple users",
        "Advanced filtering and search capabilities",
        "Time tracking and productivity analytics"
      ]
    },
    {
      title: "Weather Analytics Dashboard",
      description: "Data visualization dashboard for weather patterns and climate analysis",
      longDescription: "Created an interactive dashboard that aggregates weather data from multiple APIs and provides comprehensive analytics with beautiful visualizations.",
      technologies: ["React", "D3.js", "Python", "FastAPI", "Chart.js", "AWS"],
      liveUrl: "https://weather-analytics.com",
      githubUrl: "https://github.com/alexjohnson/weather-dashboard",
      highlights: [
        "Interactive maps with weather overlays",
        "Historical data analysis and trends",
        "Custom alert system for weather events",
        "API integration with multiple weather services"
      ]
    },
    {
      title: "AI Chat Application",
      description: "Real-time chat application with AI-powered responses and smart features",
      longDescription: "Built a modern chat application integrating OpenAI's GPT for intelligent responses, with features like message translation and sentiment analysis.",
      technologies: ["Next.js", "OpenAI API", "WebSocket", "Prisma", "TypeScript"],
      githubUrl: "https://github.com/alexjohnson/ai-chat",
      highlights: [
        "AI-powered conversation assistance",
        "Real-time message translation",
        "Sentiment analysis and mood tracking",
        "Voice message transcription"
      ]
    },
    {
      title: "Developer Portfolio Generator",
      description: "No-code solution for developers to create stunning portfolio websites",
      longDescription: "Open-source tool that helps developers create professional portfolios by connecting to their GitHub, generating project descriptions, and deploying automatically.",
      technologies: ["React", "GitHub API", "Vercel", "Tailwind CSS", "Markdown"],
      liveUrl: "https://dev-portfolio-gen.com",
      githubUrl: "https://github.com/alexjohnson/portfolio-generator",
      highlights: [
        "Automatic GitHub project detection",
        "AI-generated project descriptions",
        "One-click deployment to Vercel",
        "Customizable themes and layouts"
      ]
    },
    {
      title: "Expense Tracker API",
      description: "RESTful API for personal finance management with advanced analytics",
      longDescription: "Comprehensive backend service for expense tracking with features like category management, budget alerts, and detailed financial reporting.",
      technologies: ["Node.js", "Express", "PostgreSQL", "JWT", "Swagger", "Jest"],
      githubUrl: "https://github.com/alexjohnson/expense-tracker-api",
      highlights: [
        "Comprehensive REST API with OpenAPI documentation",
        "Advanced expense categorization and tagging",
        "Budget tracking with smart alerts",
        "Detailed financial analytics and reporting"
      ]
    }
  ];

  // Smooth scrolling for navigation
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            // Update active section logic could go here
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation sections={sections} />
      
      <main>
        <section id="hero">
          <Hero {...personalInfo} />
        </section>
        
        <section id="skills">
          <Skills skills={skills} />
        </section>
        
        <section id="experience">
          <Experience experiences={experiences} />
        </section>
        
        <section id="education">
          <Education education={education} />
        </section>
        
        <section id="projects">
          <Projects projects={projects} />
        </section>
        
        <section id="contact">
          <Contact contactInfo={personalInfo} />
        </section>
      </main>
      
      <footer className="py-8 px-4 border-t border-border bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Alex Johnson. Built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}