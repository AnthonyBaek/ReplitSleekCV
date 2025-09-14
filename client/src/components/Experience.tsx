import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, Building } from "lucide-react";

interface ExperienceItem {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <section className="py-16 px-4 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-experience-title">
            Work Experience
          </h2>
          <p className="text-muted-foreground text-lg">
            My professional journey and key accomplishments
          </p>
        </div>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="relative hover-elevate" data-testid={`card-experience-${index}`}>
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-full w-0.5 h-8 bg-border -z-10" />
              )}
              
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-foreground" data-testid={`text-position-${index}`}>
                      {exp.position}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-primary font-semibold mt-1">
                      <Building className="w-4 h-4" />
                      <span data-testid={`text-company-${index}`}>{exp.company}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:items-end gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CalendarDays className="w-4 h-4" />
                      <span className="text-sm" data-testid={`text-dates-${index}`}>
                        {exp.startDate} - {exp.endDate || 'Present'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm" data-testid={`text-location-${index}`}>
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-description-${index}`}>
                  {exp.description}
                </p>
                
                {exp.achievements.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Key Achievements:</h4>
                    <ul className="space-y-1 ml-4">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li 
                          key={achievementIndex} 
                          className="text-muted-foreground text-sm leading-relaxed list-disc"
                          data-testid={`text-achievement-${index}-${achievementIndex}`}
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {exp.technologies.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex} 
                          variant="secondary" 
                          className="text-xs"
                          data-testid={`badge-tech-${index}-${techIndex}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}