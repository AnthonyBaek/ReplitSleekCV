import Projects from '../Projects';

export default function ProjectsExample() {
  const mockProjects = [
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

  return <Projects projects={mockProjects} />;
}