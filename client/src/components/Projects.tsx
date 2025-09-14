import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Globe } from "lucide-react";

interface Project {
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
}

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const handleProjectAction = (action: string, url?: string) => {
    console.log(`${action} triggered`, url);
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-projects-title">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            A showcase of my recent work and personal projects
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="flex flex-col hover-elevate" data-testid={`card-project-${index}`}>
              <CardHeader>
                <CardTitle className="text-xl text-foreground" data-testid={`text-project-title-${index}`}>
                  {project.title}
                </CardTitle>
                <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`text-project-description-${index}`}>
                  {project.description}
                </p>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col gap-4">
                <div className="flex-1">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4" data-testid={`text-project-details-${index}`}>
                    {project.longDescription}
                  </p>
                  
                  {project.highlights.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-foreground text-sm mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {project.highlights.map((highlight, highlightIndex) => (
                          <li 
                            key={highlightIndex} 
                            className="text-muted-foreground text-xs list-disc ml-4"
                            data-testid={`text-project-highlight-${index}-${highlightIndex}`}
                          >
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex} 
                          variant="secondary" 
                          className="text-xs"
                          data-testid={`badge-project-tech-${index}-${techIndex}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <Button 
                        size="sm" 
                        className="flex-1 gap-2"
                        onClick={() => handleProjectAction('view live', project.liveUrl)}
                        data-testid={`button-project-live-${index}`}
                      >
                        <Globe className="w-3 h-3" />
                        Live Demo
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 gap-2"
                        onClick={() => handleProjectAction('view code', project.githubUrl)}
                        data-testid={`button-project-github-${index}`}
                      >
                        <Github className="w-3 h-3" />
                        Code
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}