import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, MessageCircle, Send, Github, Linkedin } from "lucide-react";

interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
}

interface ContactProps {
  contactInfo: ContactInfo;
}

export default function Contact({ contactInfo }: ContactProps) {
  const handleContactMethod = (method: string, value: string) => {
    console.log(`Contact via ${method}:`, value);
  };

  const handleQuickMessage = () => {
    console.log('Quick message triggered');
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-contact-title">
            Get In Touch
          </h2>
          <p className="text-muted-foreground text-lg">
            Let's discuss opportunities and build something amazing together
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div 
                className="flex items-center gap-3 p-3 rounded-md hover-elevate cursor-pointer"
                onClick={() => handleContactMethod('email', contactInfo.email)}
                data-testid="button-contact-email-info"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Email</div>
                  <div className="text-sm text-muted-foreground">{contactInfo.email}</div>
                </div>
              </div>
              
              <div 
                className="flex items-center gap-3 p-3 rounded-md hover-elevate cursor-pointer"
                onClick={() => handleContactMethod('phone', contactInfo.phone)}
                data-testid="button-contact-phone-info"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Phone</div>
                  <div className="text-sm text-muted-foreground">{contactInfo.phone}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-md">
                <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Location</div>
                  <div className="text-sm text-muted-foreground" data-testid="text-contact-location">
                    {contactInfo.location}
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <div className="text-sm font-medium text-foreground mb-3">Connect with me</div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleContactMethod('github', contactInfo.github)}
                    data-testid="button-contact-github"
                  >
                    <Github className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleContactMethod('linkedin', contactInfo.linkedin)}
                    data-testid="button-contact-linkedin"
                  >
                    <Linkedin className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Quick Actions */}
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Let's Connect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm leading-relaxed">
                I'm always interested in discussing new opportunities, collaborating on exciting projects, 
                or simply having a conversation about technology and innovation.
              </p>
              
              <div className="space-y-3">
                <Button 
                  className="w-full gap-2"
                  onClick={() => handleContactMethod('email', contactInfo.email)}
                  data-testid="button-send-email"
                >
                  <Mail className="w-4 h-4" />
                  Send Email
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={handleQuickMessage}
                  data-testid="button-quick-message"
                >
                  <MessageCircle className="w-4 h-4" />
                  Quick Message
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={() => handleContactMethod('phone', contactInfo.phone)}
                  data-testid="button-schedule-call"
                >
                  <Phone className="w-4 h-4" />
                  Schedule a Call
                </Button>
              </div>
              
              <div className="mt-6 p-4 bg-muted/50 rounded-md">
                <div className="text-sm font-medium text-foreground mb-2">Response Time</div>
                <div className="text-xs text-muted-foreground">
                  I typically respond to emails within 24 hours and phone calls within 2-3 business days.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="mt-12 text-center">
          <div className="text-sm text-muted-foreground">
            Available for freelance projects and full-time opportunities
          </div>
        </div>
      </div>
    </section>
  );
}