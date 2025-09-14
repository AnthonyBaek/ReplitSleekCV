import Navigation from '../Navigation';

export default function NavigationExample() {
  const mockSections = [
    { id: 'hero', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  return <Navigation sections={mockSections} />;
}