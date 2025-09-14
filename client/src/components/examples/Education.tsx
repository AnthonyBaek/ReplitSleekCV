import Education from '../Education';

export default function EducationExample() {
  const mockEducation = [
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

  return <Education education={mockEducation} />;
}