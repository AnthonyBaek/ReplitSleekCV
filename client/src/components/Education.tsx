import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  achievements: string[];
  relevantCourses: string[];
}

interface EducationProps {
  education: EducationItem[];
}

export default function Education({ education }: EducationProps) {
  return (
    <section className="py-16 px-4 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-education-title">
            Education
          </h2>
          <p className="text-muted-foreground text-lg">
            Academic background and continuous learning journey
          </p>
        </div>
        
        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-education-${index}`}>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-foreground flex items-center gap-2" data-testid={`text-degree-${index}`}>
                      <GraduationCap className="w-5 h-5 text-primary" />
                      {edu.degree} in {edu.field}
                    </CardTitle>
                    <div className="text-primary font-semibold mt-1" data-testid={`text-institution-${index}`}>
                      {edu.institution}
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:items-end gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm" data-testid={`text-education-dates-${index}`}>
                        {edu.startDate} - {edu.endDate}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm" data-testid={`text-education-location-${index}`}>
                        {edu.location}
                      </span>
                    </div>
                    {edu.gpa && (
                      <Badge variant="secondary" data-testid={`badge-gpa-${index}`}>
                        GPA: {edu.gpa}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {edu.achievements.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Achievements:</h4>
                    <ul className="space-y-1 ml-4">
                      {edu.achievements.map((achievement, achievementIndex) => (
                        <li 
                          key={achievementIndex} 
                          className="text-muted-foreground text-sm leading-relaxed list-disc"
                          data-testid={`text-education-achievement-${index}-${achievementIndex}`}
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {edu.relevantCourses.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Relevant Coursework:</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.relevantCourses.map((course, courseIndex) => (
                        <Badge 
                          key={courseIndex} 
                          variant="outline" 
                          className="text-xs"
                          data-testid={`badge-course-${index}-${courseIndex}`}
                        >
                          {course}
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