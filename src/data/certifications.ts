export interface Certification {
  title: string;
  issuer: string;
  pdfUrl: string;
  verifiedUrl: string;
  category: "aiMl" | "dev" | "data";
  code?: string;
}

export const certifications: Certification[] = [
  {
    title: "Advanced AI and Machine Learning Techniques and Capstone",
    issuer: "Microsoft",
    pdfUrl: "/Courses Certificates/Advanced AI and Machine Learning Techniques and Capstone.pdf",
    verifiedUrl: "https://coursera.org/verify/HWGDZJLUI8QE",
    category: "aiMl"
  },
  {
    title: "AI & Deep Learning Concepts and Applications",
    issuer: "DeepLearning.AI",
    pdfUrl: "/Courses Certificates/AI & Deep Learning Concepts and Applications.pdf",
    verifiedUrl: "https://coursera.org/verify/4VJFT665JL0S",
    category: "aiMl"
  },
  {
    title: "AI For Everyone",
    issuer: "DeepLearning.AI",
    pdfUrl: "/Courses Certificates/AI For Everyone.pdf",
    verifiedUrl: "https://coursera.org/verify/9UJVRIV8PA3X",
    category: "aiMl"
  },
  {
    title: "Automate Cybersecurity Tasks with Python",
    issuer: "Google",
    pdfUrl: "/Courses Certificates/Automate Cybersecurity Tasks with Python.pdf",
    verifiedUrl: "https://coursera.org/verify/ORMDUX8L6UT5",
    category: "data"
  },
  {
    title: "Data Structures and Algorithms",
    issuer: "Coursera",
    pdfUrl: "/Courses Certificates/Data Structures and Algorithms.pdf",
    verifiedUrl: "https://coursera.org/verify/30L3HNI1Q256",
    category: "dev"
  },
  {
    title: "Deep Learning",
    issuer: "Coursera",
    pdfUrl: "/Courses Certificates/Deep Learning.pdf",
    verifiedUrl: "/Courses Certificates/Deep Learning.pdf",
    code: "9208104",
    category: "aiMl"
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    pdfUrl: "/Courses Certificates/Foundations of Cybersecurity.pdf",
    verifiedUrl: "https://coursera.org/verify/ZUQIDRCPXUJC",
    category: "data"
  },
  {
    title: "Generative AI",
    issuer: "LinkedIn Learning",
    pdfUrl: "/Courses Certificates/Generative AI.pdf",
    verifiedUrl: "https://www.linkedin.com/learning/certificates/4c5b4564788af4af674eb7f655be6efb93bc486fb3f7f778ecdb6129138b9d1d",
    category: "aiMl"
  },
  {
    title: "Introduction to Data Analytics",
    issuer: "Coursera",
    pdfUrl: "/Courses Certificates/Introduction to Data Analytics.pdf",
    verifiedUrl: "/Courses Certificates/Introduction to Data Analytics.pdf",
    code: "9225575",
    category: "data"
  },
  {
    title: "Introduction to Data Science",
    issuer: "Coursera",
    pdfUrl: "/Courses Certificates/Introduction to Data Science.pdf",
    verifiedUrl: "/Courses Certificates/Introduction to Data Science.pdf",
    code: "9196004",
    category: "data"
  },
  {
    title: "Introduction to Front-End Development",
    issuer: "Meta",
    pdfUrl: "/Courses Certificates/Introduction to Front-End Development.pdf",
    verifiedUrl: "https://coursera.org/verify/71KOE3LZMU2V",
    category: "dev"
  },
  {
    title: "Introduction to Software Engineering",
    issuer: "IBM",
    pdfUrl: "/Courses Certificates/Introduction to Software Engineering.pdf",
    verifiedUrl: "https://coursera.org/verify/PA8Q5LPE5CQM",
    category: "dev"
  },
  {
    title: "Investment Banking Financial Analysis and Valuation",
    issuer: "Coursera",
    pdfUrl: "/Courses Certificates/Investment Banking Financial Analysis and Valuation.pdf",
    verifiedUrl: "https://coursera.org/verify/TNO9MKNQWMDG",
    category: "data"
  },
  {
    title: "Machine Learning",
    issuer: "Coursera",
    pdfUrl: "/Courses Certificates/Machine Learning.pdf",
    verifiedUrl: "/Courses Certificates/Machine Learning.pdf",
    code: "9224847",
    category: "aiMl"
  },
  {
    title: "MERN Certificate",
    issuer: "Meta",
    pdfUrl: "/Courses Certificates/MERN Certificate.pdf",
    verifiedUrl: "/Courses Certificates/MERN Certificate.pdf",
    code: "7348115",
    category: "dev"
  },
  {
    title: "Object Oriented Programming in Java",
    issuer: "Coursera",
    pdfUrl: "/Courses Certificates/Object Oriented Programming in Java.pdf",
    verifiedUrl: "https://coursera.org/verify/P36LFMA3SJBA",
    category: "dev"
  },
  {
    title: "Play It Safe Manage Security Risks",
    issuer: "Google",
    pdfUrl: "/Courses Certificates/Play It Safe Manage Security Risks.pdf",
    verifiedUrl: "https://coursera.org/verify/6XYAKX2PO1VK",
    category: "data"
  },
  {
    title: "Python Programming Fundamentals",
    issuer: "Microsoft",
    pdfUrl: "/Courses Certificates/Python Programming Fundamentals.pdf",
    verifiedUrl: "https://coursera.org/verify/98SCEW6HF2VS",
    category: "data"
  }
];
