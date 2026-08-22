export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  challenges: string;
  solution: string;
  results: string;
  github?: string;
  demo?: string;
  futureImprovements?: string[];
}

export const projects: Project[] = [
  {
    id: "1dollarlogo",
    title: "1DollarLogo",
    subtitle: "AI-Powered Logo Generator",
    description: "An innovative MERN application utilizing the OpenAI API to generate high-fidelity, customized logos for businesses instantly and affordably.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "OpenAI API", "Tailwind CSS","Firebase", "FireStore", "AI", "Javascript"],
    features: [
      "Generative AI Logo Creation via custom Prompt Engineering pipelines.",
      "Secure user authentication and custom dashboard for viewing past designs.",
      "Fully responsive editing interface allowing users to adjust text, colors, and layout.",
      "Integration of Stripe payments for seamless 1-dollar generation charges.",
      "Automated SVG generation and scaling for high-resolution vector exports."
    ],
    challenges: "Creating logos that look professional, clean, and vector-ready rather than cluttered digital paintings, and managing OpenAI API costs and latency.",
    solution: "Designed a pre-processing pipeline that transforms simple user inputs into highly structured vector-oriented prompt strings. Implemented rendering micro-templates that overlay generated graphic symbols onto professional typography containers. Integrated Redis-based queue management to handle high-traffic response buffering.",
    results: "Enabled business owners to generate high-quality vector-like SVG and PNG logo variations in under 15 seconds, creating a cost-effective, automated service serving hundreds of logos daily.",
    github: "https://github.com/Khuramshahzad3/1dollarlogo",
    demo: "https://1dollarlogo.vercel.app/",
    futureImprovements: [
      "Transition to custom-trained Stable Diffusion models optimized for logo design.",
      "Add interactive vector modification nodes directly inside the browser using canvas tools.",
      "Support multi-language prompts and industry-specific brand kits."
    ]
  },
  {
    id: "estate-pro",
    title: "Estate Pro",
    subtitle: "AI-Powered Real Estate Platform",
    description: "A comprehensive property management platform that integrates machine learning models to predict house prices and features an interactive AI chatbot.",
    technologies: ["MongoDB", "Express", "React", "Node.js","Supabase", "Javascript", "Gemini", "Python Flask", "Scikit-Learn", "Leaflet Maps"],
    features: [
      "Dynamic Property Listing, auction system, and interactive map-based search.",
      "AI Chatbot for answering property inquiries, scheduling tours, and guiding investments.",
      "Machine learning regression model to predict real estate prices based on locality, size, and amenities.",
      "Role-based Dashboards (Buyers, Sellers, Auctioneers, and Admins).",
      "Interactive reviews, ratings, and company verification profiles."
    ],
    challenges: "Training a highly accurate price prediction model with limited, unstructured Pakistani real estate datasets and executing predictions smoothly inside a Node.js ecosystem.",
    solution: "Built a Python-based Flask microservice hosting a Gradient Boosting Regressor trained on cleaned scraped local listings. Implemented a robust data validation engine in Node.js to normalize input properties before sending predictions. Configured Geolocation integration with OpenStreetMap to fetch coordinate-based distances to amenities.",
    results: "Achieved 92.4% prediction accuracy on test data. Significantly enhanced conversion rates by 40% using the smart chatbot to qualify client interest and auto-generate viewing schedules.",
    github: "https://github.com/Khuramshahzad3/estate-pro",
    demo: "https://estateepro.netlify.app/",
    futureImprovements: [ 
      "Incorporate Computer Vision to evaluate property condition ratings from listing photos.",
      "Expand prediction scope to include market trend forecasting for major metropolitan areas.",
      "Integrate VR-based virtual property tours directly in the React frontend."
    ]
  }, 
  {
    id: "smart-card",
    title: "Smart Card Platform",
    subtitle: "Digital Business Card Ecosystem",
    description: "A digital business card platform enabling individuals and corporations to build customizable, interactive landing pages and digital cards.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Imgly CreativeEditorSDK", "Tailwind CSS", "Firebase", "AI", "Javascript"],
    features: [
      "Interactive drag-and-drop designer interface powered by Imgly SDK.",
      "QR Code generation for instant profile sharing and contact downloading.",
      "Corporate/Team dashboards with bulk template publishing and member permissions.",
      "Real-time analytics showing card views, click-through rates, and contact saves.",
      "Support for multiple templates and custom branding packages."
    ],
    challenges: "Syncing the canvas states of a heavy browser editor SDK with MongoDB, while maintaining responsive web rendering for cards accessed on mobile devices.",
    solution: "Designed a JSON schema that stores abstract card layouts and assets, rendering them server-side for performance and client-side via a lightweight React renderer. Built caching mechanisms for quick load times.",
    results: "Reduced business card loading speed to under 1.2s. Supported hundreds of custom templates with a solid drag-and-drop designer that exports both SVG print-ready cards and fully responsive landing pages.",
    github: "https://github.com/Khuramshahzad3/smartcard-with-landingpage",
    demo: "https://smartcard.example.com",
    futureImprovements: [ 
      "Add NFC card writing integration via mobile app web interfaces.",
      "Incorporate advanced analytics reports showing traffic source distributions.",
      "Add direct contact sync with Salesforce, HubSpot, and Google Contacts."
    ]
  }, 
  {
    id: "erp-system",
    title: "ERP Sales & Customer Management System",
    subtitle: "Enterprise Resource Planning Module",
    description: "A production-ready full-stack Enterprise Resource Planning (ERP) module focused on Sales, Customer profiles, Inventory catalogs, and order workflows. Built with a React + Vite + TypeScript frontend and Node.js + Express + TypeScript + MongoDB backend. Includes pre-seeded credentials for System Admin (admin@erp.com), Sales Manager (manager@erp.com), and Sales Representative (rep@erp.com) roles.",
    technologies: ["React", "Vite", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod", "Recharts"],
    features: [
      "Role-Based Access Control: System Admin, Sales Manager, and Sales Representative.",
      "Customer Profile Management with full CRUD capabilities.",
      "Inventory & Product Catalog Management with admin-only controls.",
      "Sales Order Workflows and status tracking from draft to completed.",
      "Audit logs, action tracking, and analytical sales reporting dashboards."
    ],
    challenges: "Securing role-based authorization rules across full-stack endpoints, managing complex state dependencies for order item listings in MongoDB, and providing safe pre-seeded demo accounts.",
    solution: "Designed custom Express middleware handling JWT claims and role validations. Implemented transactional state updates in MongoDB for orders, adjusting inventory in real-time. Built a responsive frontend dashboard mapping permissions dynamically to UI routes and interactive components.",
    results: "Built a fully operational, production-ready ERP system with seamless demo credential switching, facilitating mock sales operations with accurate audit logging.",
    github: "https://github.com/Khuramshahzad3/erp-project",
    demo: "https://erp-web-app0.netlify.app/",
    futureImprovements: [
      "Integrate automated email invoice sending via SendGrid/Nodemailer.",
      "Add support for multiple warehouse locations and stock transfers.",
      "Implement real-time notification alerts for critical inventory levels using WebSockets."
    ]
  },
  {
    id: "cdcs-portfolio",
    title: "CDCS Company Portfolio Website",
    subtitle: "Corporate IT & Consulting Services Platform",
    description: "A modern, highly responsive corporate portfolio website built for CDCS (Creative Digital Consulting Services) to showcase their mission, strategy, outsourcing solutions, and professional IT services.",
    technologies: ["React", "Vite", "React Router", "Tailwind CSS", "AOS (Animate On Scroll)", "FontAwesome Icons", "Javascript"],
    features: [
      "Interactive and responsive corporate landing page with smooth scroll animations.",
      "Comprehensive service showcase pages including IT consulting, strategy, and outsourcing services.",
      "Dynamic navigation layout with custom routing structure and professional styling.",
      "Professional contact and feedback sections with responsive footer integration."
    ],
    challenges: "Designing a clean, professional UX suitable for enterprise-grade digital services while maintaining fast load times and cross-browser responsiveness.",
    solution: "Utilized Vite for minimal build overhead, modular React components for maintainable section architectures, and AOS libraries to provide lightweight, elegant animations.",
    results: "A sleek, fully responsive agency website highlighting CDCS service capabilities, running at optimal client performance.",
    github: "https://github.com/Khuramshahzad3/cdcs-web-project",
    demo: "https://cdcs-web-project.netlify.app/",
    futureImprovements: [
      "Integrate a headless CMS (like Sanity or Strapi) for dynamic content and blog management.",
      "Implement multi-language localization (i18n) support.",
      "Add an interactive appointment booking widget for consultation calls."
    ]
  }
];
