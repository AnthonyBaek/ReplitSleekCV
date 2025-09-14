import Contact from '../Contact';

export default function ContactExample() {
  const mockContactInfo = {
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    github: "github.com/alexjohnson",
    linkedin: "linkedin.com/in/alexjohnson"
  };

  return <Contact contactInfo={mockContactInfo} />;
}