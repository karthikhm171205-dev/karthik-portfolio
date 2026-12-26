export const projects = [
  {
    id: "jee-prep",
    title: "JEE Prep CBT — Mock Test & Concept Analyzer",
    type: "Full Stack",
    status: "Live",
    isUnderDevelopment: false,
    technologies: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "KaTeX", "Recharts"],
    description:
      "Full-stack Next.js and MongoDB Atlas application for JEE Main & Advanced mock tests using PYQs, featuring an NTA CBT simulator, weak-concept analyzer, and admin diagnostics.",
    features: [
      "Authentic NTA Computer-Based Test (CBT) simulator",
      "Custom hybrid mock tests across Physics, Chemistry & Maths",
      "Post-test Weak Concept Analyzer with Recharts visualizations",
      "KaTeX math rendering & atomic response persistence",
      "Admin panel with student diagnostic reports"
    ],
    liveUrl: "https://jee-prep-eight.vercel.app",
    githubUrl: "https://github.com/karthikhm171205-dev/jee-prep"
  },
  {
    id: "carebridge",
    title: "CareBridge — Rural Hospital Care Continuity Portal",
    type: "Full Stack",
    status: "Live",
    isUnderDevelopment: false,
    technologies: ["React.js", "Flask", "Python", "MongoDB", "JWT", "Tailwind CSS"],
    description:
      "Multi-language care-continuity portal designed for rural communities, PHCs, and government hospitals with Rural Health Cards, paper Rx capture, and direct doctor access.",
    features: [
      "Supports 9 languages for rural accessibility",
      "Rural Health Cards & patient continuity records",
      "Paper prescription capture & clinical workflow",
      "JWT-secured doctor & patient access control",
      "Deployed via Vercel Services (React + Flask API)"
    ],
    liveUrl: "https://carebridge-chi-six.vercel.app",
    githubUrl: "https://github.com/karthikhm171205-dev/techseige"
  },
  {
    id: "civic-portal",
    title: "Accessible Civic Service Portal",
    type: "Full Stack",
    status: "Live",
    isUnderDevelopment: false,
    technologies: ["React.js", "TypeScript", "Express.js", "Node.js", "WCAG 2.2"],
    description:
      "Decoupled, WCAG 2.2 AA/AAA-aligned citizen service directory built after auditing the National Portal of India with Lighthouse, Playwright, and axe-core.",
    features: [
      "WCAG 2.2 AA/AAA accessible UI & keyboard navigation",
      "Express.js REST API with search & category filtering",
      "Automated Playwright + axe-core accessibility testing",
      "Architecture Decision Record & baseline audit docs",
      "Deployed as monorepo via Vercel Services"
    ],
    liveUrl: "https://reverse-engineering-sable.vercel.app",
    githubUrl: "https://github.com/karthikhm171205-dev/reverse-engineering"
  },
  {
    id: "inkflow-blog",
    title: "InkFlow — Full-Stack Blog Platform",
    type: "Full Stack",
    status: "Live",
    isUnderDevelopment: false,
    technologies: ["React.js", "Flask", "SQLAlchemy", "JWT", "MySQL"],
    description:
      "Full-stack community publishing and blogging platform with Markdown authoring, likes, bookmarks, comments, author profiles, and JWT authentication.",
    features: [
      "JWT authentication & protected author workflows",
      "Markdown post authoring, categories & search",
      "Likes, bookmarks, comments & author profiles",
      "Dark/light theme toggle & responsive React UI",
      "Flask + SQLAlchemy REST API backend"
    ],
    liveUrl: "https://blog-platform-psi-seven.vercel.app",
    githubUrl: "https://github.com/karthikhm171205-dev/blog_platform"
  },
  {
    id: "academic-tracking",
    title: "Student Academic Tracking System",
    type: "Full Stack",
    status: "Live",
    isUnderDevelopment: false,
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Supabase"],
    description:
      "Role-based academic tracking platform for Students, Faculty, and Admins with GPA, attendance, marks, analytics charts, and PDF/Excel exports.",
    features: [
      "Three-role access control (Student, Faculty, Admin)",
      "Attendance, marks, assignments & exam tracking",
      "Interactive Recharts analytics & AI study planner",
      "PDF (jsPDF) & Excel (xlsx) report exports",
      "Supabase auth & PostgreSQL backend"
    ],
    liveUrl: "https://student-academic-tracking-system.vercel.app",
    githubUrl: "https://github.com/karthikhm171205-dev/Student-Academic-Tracking-System"
  },
  {
    id: "ecommerce-platform",
    title: "E-Commerce Web Application",
    type: "Full Stack",
    status: "Live",
    isUnderDevelopment: false,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    description:
      "Full-stack e-commerce web application with user authentication, role-based authorization, product management, shopping cart, checkout, and order tracking.",
    features: [
      "User authentication & role-based authorization",
      "Product management & catalog APIs",
      "Shopping cart & checkout workflows",
      "Order management system",
      "RESTful backend APIs with MongoDB Atlas"
    ],
    liveUrl: "https://ecommerce-app-qr67.onrender.com/",
    githubUrl: "https://github.com/karthikhm171205-dev/ecommerce"
  },
  {
    id: "task-manager",
    title: "Task Management Application",
    type: "Full Stack",
    status: "Live",
    isUnderDevelopment: false,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    description:
      "Full-stack task management application with user registration, login, JWT authentication, protected routes, and task CRUD operations.",
    features: [
      "User registration & secure login",
      "JWT authentication & protected routes",
      "Task CRUD operations (Create, Read, Update, Delete)",
      "MongoDB Atlas cloud integration",
      "Frontend & API deployed on Render"
    ],
    liveUrl: "https://task-manager-frontend-7qxt.onrender.com",
    githubUrl: "https://github.com/karthikhm171205-dev/-task-manager"
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    type: "Frontend",
    status: "Live",
    isUnderDevelopment: false,
    technologies: ["React.js", "Vite", "JavaScript", "CSS3"],
    description:
      "Modern, responsive developer portfolio with dark theme, interactive terminal hero, project showcase, AI assistant widget, and resume viewer.",
    features: [
      "Dark-first modern developer design with glassmorphism",
      "Interactive terminal card hero section",
      "Resume modal with PDF preview & download",
      "Filterable project cards with live demo links",
      "Fully responsive — Mobile, Tablet & Desktop"
    ],
    liveUrl: "https://karthik-portfolio-psi-khaki.vercel.app",
    githubUrl: "https://github.com/karthikhm171205-dev/karthik-portfolio"
  }
];
