export interface Education {
  degree: string;
  institution: string;
  duration: string;
  cgpaOrMarks: string;
  highlights: string[];
  coursework?: string[];
}

export const educations: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Gujrat",
    duration: "2022 – 2026",
    cgpaOrMarks: "CGPA: 3.62 / 4.00",
    highlights: [
      "2nd Position in 2nd Semester with an SGPA of 3.83",
      "2nd Position in 8th Semester with an SGPA of 3.94",
      "Focused on advanced research projects combining software design and machine learning algorithms"
    ],
    coursework: [
      "Analysis of Algorithms",
      "Artificial Intelligence",
      "Database Systems",
      "Software Engineering",
      "Machine Learning Concepts",
      "Probability and Statistics"
    ]
  },
  {
    degree: "Intermediate (Pre-Engineering)",
    institution: "Government Zamindar Graduate College",
    duration: "2019 – 2021",
    cgpaOrMarks: "Marks: 96.63%",
    highlights: [
      "2nd Position in FSc Pre-Engineering in College ",
      "Achieved high marks in Mathematics, Physics, and Chemistry." 
    ]
  },
  {
    degree: "Matriculation (Computer Science)",
    institution: "Government Higher Secondary School Sook Kalan Gujrat",
    duration: "2017 – 2019",
    cgpaOrMarks: "Marks: 93%",
    highlights: [
      "2nd Position in Matriculation in School ",
      "Achieved high marks in Computer Science, Mathematics, Physics, and Chemistry."
    ]
  }
];
