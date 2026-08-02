export interface Experience {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  achievements?: string[];
}

export const experiences: Experience[] = [
  {
    company: "AICS Technologies",
    role: "Full Stack Web Developer",
    duration: "February 2025 – October 2025",
    responsibilities: [
      "Developed high-performance MERN Stack applications matching rigorous client criteria.",
      "Built, tested, and deployed scalable Node.js/Express REST APIs with MongoDB schemas.",
      "Integrated AI features, including OpenAI APIs and vector databases, to enable smart content extraction and generation.",
      "Developed responsive and interactive frontend layouts using React.js, Tailwind CSS, and custom UI elements.",
      "Collaborated closely with product managers and other developers to build features in agile environments."
    ],
    achievements: [
      "Redesigned the core API structure, reducing database latency by 25%.",
      "Successfully delivered 3 complex client portals on time with exceptional feedback."
    ]
  },
  {
    company: "VisionBird Technologies",
    role: "Web Developer Intern",
    duration: "July 2024 – September 2024",
    responsibilities: [
      "Assisted in building responsive user interfaces using React.js and modern state management tools.",
      "Collaborated with backend teams to integrate REST APIs and handle dynamic data rendering.",
      "Participated in design reviews and translated wireframes and Figma designs into modular, reusable components."
    ],
    achievements: [
      "Implemented a layout system that improved tablet/mobile loading speed by 15%.",
      "Developed reusable forms and input components adopted by other team projects."
    ]
  },
  {
    company: "Business Incubation Center, University of Gujrat",
    role: "Frontend Developer Intern",
    duration: "May 2023 – October 2023",
    responsibilities: [
      "Developed dynamic and responsive startup landing pages using React.js, HTML5, CSS3, and JavaScript.",
      "Ensured pixel-perfect responsiveness across desktop, tablet, and mobile configurations.",
      "Assisted incubatee startups in prototyping MVPs and establishing their online footprints."
    ],
    achievements: [
      "Helped launch 4 startup website prototypes that were showcased during incubation demo day."
    ]
  }
];
