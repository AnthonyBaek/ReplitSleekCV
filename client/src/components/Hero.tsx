import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Mail, Phone, MapPin, Github, Linkedin, Download } from "lucide-react";
import profileImage from "@assets/generated_images/Professional_software_engineer_headshot_f8535ffa.png";

interface HeroProps {
  name: string;
  title: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
}

export default function Hero({
  name,
  title,
  bio,
  location,
  email,
  phone,
  github,
  linkedin,
}: HeroProps) {
  const handleDownloadCV = () => {
    console.log('Download CV triggered');
  };

  const handleContact = (type: string) => {
    console.log(`Contact via ${type} triggered`);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 px-4">
      <Card className="w-full max-w-4xl p-8 md:p-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
            <Avatar className="w-48 h-48 md:w-56 md:h-56 border-4 border-primary/20">
              <AvatarImage src={profileImage} alt={name} className="object-cover" />
              <AvatarFallback className="text-4xl font-bold">
                {name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2" data-testid="text-hero-name">
              {name}
            </h1>
            <h2 className="text-xl md:text-2xl text-primary font-semibold mb-4" data-testid="text-hero-title">
              {title}
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed" data-testid="text-hero-bio">
              {bio}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-6 justify-center md:justify-start">
              <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-location">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{location}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-email">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{email}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-phone">
                <Phone className="w-4 h-4" />
                <span className="text-sm">{phone}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button 
                onClick={() => handleContact('email')} 
                className="gap-2"
                data-testid="button-contact-email"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </Button>
              <Button 
                variant="outline" 
                onClick={handleDownloadCV}
                className="gap-2"
                data-testid="button-download-cv"
              >
                <Download className="w-4 h-4" />
                Download CV
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => handleContact('github')}
                data-testid="button-github"
              >
                <Github className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => handleContact('linkedin')}
                data-testid="button-linkedin"
              >
                <Linkedin className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}