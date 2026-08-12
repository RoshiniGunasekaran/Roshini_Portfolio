// Portfolio content — single source of truth.
// Keep claims aligned with the current resume and actual project work.

export const personal = {
  name: "Roshini G",
  initials: "RG",
  title: "Software Engineer",
  subtitle: "Java · SQL · AI/ML · Software Development",
  location: "Tamil Nadu, India",
  email: "roshinig.work@gmail.com",
  phone: "+91 6384032435",
  linkedin: "https://www.linkedin.com/in/roshini-gunasekaran/",
  github: "https://github.com/RoshiniGunasekaran",
  leetcode: "https://leetcode.com/u/RoshiniGunasekaran",
  availability: "Immediate Joiner · Open to Full-Time Software Engineering Roles",
  tagline: "I build reliable software by combining engineering fundamentals, AI/ML, and automation.",
  summary:
    "Early-career Software Engineer with hands-on experience in Java, SQL, TypeScript, web development, automation, and AI/ML. During a healthcare technology internship, I built a 220+ scenario Playwright automation framework that reduced regression testing time by 75%, worked with SQL and Snowflake for data validation, and developed an AI-assisted JIRA workflow using Cursor and Atlassian MCP. My academic work includes full-stack applications, computer vision projects, and a co-authored deep learning research paper.",
  personalStatement:
    "I enjoy understanding how software works, solving engineering problems, and turning ideas into reliable applications. My foundation in Artificial Intelligence and Machine Learning led me to explore software development, automation, and intelligent systems through academic projects, research, and industry experience. I bring together programming, databases, APIs, AI/ML, and testing to build practical software that is maintainable, reliable, and useful.",
  resumeUrl: "/resume.pdf" as string | null,
};

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const highlights = [
  { label: "Automation Scenarios Built", value: "220+" },
  { label: "Regression Time Reduced", value: "75%" },
  { label: "Business Modules Covered", value: "8" },
  { label: "Major Defects Tracked", value: "25+" },
];

export const experience = [
  {
    role: "Programmer Intern, Healthcare Technology",
    company: "Integra Connect",
    duration: "September 2025 – June 2026",
    location: "Remote, India",
    bullets: [
      "Engineered a modular Playwright automation framework using TypeScript, Cucumber BDD, and Page Object Model, covering 220+ test scenarios and reducing manual regression testing time by 75% across healthcare applications.",
      "Designed and executed 200+ structured test cases across the SDLC/STLC using boundary-value analysis and equivalence partitioning across 8 business modules, strengthening functional coverage and defect detection.",
      "Authored SQL validation logic against Snowflake to verify dashboard metrics and data integrity across 6 dashboards and 8 client configurations, ensuring reporting accuracy for enterprise clients.",
      "Built an AI-assisted JIRA workflow using Cursor and Atlassian MCP for audit tracking and test-case generation, supporting Agile/Scrum delivery while tracking 25+ major defects through resolution.",
    ],
  },
];

export type SkillCategory = {
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Java", "Python", "TypeScript", "SQL", "Object-Oriented Programming", "Data Structures & Algorithms"],
  },
  {
    title: "Software Engineering",
    skills: ["REST APIs", "SDLC", "Agile / Scrum", "Git & GitHub", "Software Design", "Debugging"],
  },
  {
    title: "Web & Data",
    skills: ["React", "Node.js", "MongoDB", "Snowflake", "Database Testing", "Data Validation"],
  },
  {
    title: "AI / Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "CNN · EfficientNet · ResNet · U-Net",
      "PyTorch · TensorFlow",
      "OpenCV",
    ],
  },
  {
    title: "Testing & Automation",
    skills: [
      "Playwright",
      "Selenium",
      "Cucumber BDD",
      "Gherkin",
      "Page Object Model",
      "API / REST API Testing",
      "Functional & Integration Testing",
      "End-to-End Testing",
    ],
  },
  {
    title: "Engineering Tools",
    skills: ["Postman", "JIRA", "Cursor", "Atlassian MCP", "Git & GitHub", "Agile Scrum"],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  role: string;
  tags: string[];
  highlights: string[];
  link?: string;
  isPrivate?: boolean;
  paperStatus?: "Under Review" | "Accepted" | "Published";
};

export const projects: Project[] = [
  {
    title: "FoodRec — AI Recipe Recommender",
    category: "Full-Stack Development",
    role: "Full-Stack Developer",
    description:
      "A personalized recipe recommendation application built around structured ingredient and dietary data, with reliable real-time search and REST API integration.",
    tags: ["MERN Stack", "Node.js", "MongoDB", "REST API"],
    highlights: [
      "Architected a normalized MongoDB schema around ingredient and dietary-tag fields for accurate filtering",
      "Engineered REST API endpoints in Node.js to connect application layers",
      "Built reliable real-time recipe search and recommendation flows",
    ],
    isPrivate: true,
  },
  {
    title: "EcoLoop — Smart Waste Management Platform",
    category: "Web Application",
    role: "Frontend Developer",
    description:
      "A multi-role waste management platform connecting customers, delivery partners, recycling industries, and administration through a unified application experience.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite"],
    highlights: [
      "Designed a responsive application with role-based dashboards and authentication",
      "Implemented a multi-stage pickup lifecycle with wallet and rewards flows",
      "Used centralized application state and Supabase-backed data flows for the platform modules",
    ],
    isPrivate: true,
  },
  {
    title: "QA Automation Framework",
    category: "Engineering Automation",
    role: "Programmer Intern",
    description:
      "A scalable automation framework for healthcare web applications, built around reusable Page Object Model components with API and data validation.",
    tags: ["Playwright", "TypeScript", "Cucumber BDD", "Gherkin", "POM", "Postman", "Snowflake"],
    highlights: [
      "Automated 220+ test scenarios and reduced manual regression testing time by 75%",
      "Built reusable automation components with Page Object Model architecture",
      "Integrated REST API validation and Snowflake data checks into quality workflows",
    ],
    isPrivate: true,
  },
  {
    title: "AI-Dress Up — Virtual Try-On System",
    category: "AI / Computer Vision",
    role: "AI/ML Developer",
    description:
      "A real-time virtual try-on system focused on improving garment boundary detection through a custom-trained image segmentation model.",
    tags: ["Python", "OpenCV", "TensorFlow", "CNN", "U-Net"],
    highlights: [
      "Built a U-Net segmentation CNN using a curated and preprocessed clothing dataset",
      "Improved garment overlay accuracy for a real-time virtual try-on workflow",
      "Secured 1st Place at the PunchBiz Salem technology competition",
    ],
    isPrivate: true,
  },
  {
    title: "Fruit & Vegetable Ripeness Identification",
    category: "AI / Computer Vision",
    role: "AI/ML Developer",
    description:
      "An image classification system for fruit and vegetable ripeness detection, comparing pretrained CNN architectures for practical quality assessment.",
    tags: ["Python", "PyTorch", "OpenCV", "EfficientNet", "ResNet18", "DenseNet121", "MobileNetV3"],
    highlights: [
      "Built preprocessing and augmentation pipelines for image classification",
      "Compared multiple CNN architectures for accuracy and efficiency",
      "Evaluated models using accuracy, precision, recall, F1-score, and confusion matrices",
    ],
    isPrivate: true,
  },
  {
    title: "An Attention-Driven Deep Learning Approach for Fruit Freshness Detection",
    category: "Research Publication",
    role: "Research Author",
    description:
      "Co-authored research proposing an EfficientNet-B2 architecture enhanced with Edge Enhancement and Feature Fusion Enhancement layers for automated fruit freshness classification.",
    tags: ["Python", "PyTorch", "EfficientNet-B2", "Attention Mechanism", "Computer Vision"],
    highlights: [
      "Achieved 98.67% validation accuracy on the evaluation dataset",
      "Reported 98.72% precision, 98.67% recall, and 98.69% F1-score",
      "Designed an attention-based architecture combining edge and feature-fusion enhancement layers",
    ],
    paperStatus: "Under Review",
  },
];

export const achievements = [
  {
    title: "IEEE Research Paper",
    subtitle: "An Attention-Driven Deep Learning Approach for Fruit Freshness Detection",
    description:
      "Co-authored a research paper proposing an attention-based deep learning architecture for automated fruit freshness detection using EfficientNet-B2 with edge enhancement and feature fusion techniques.",
    status: "Under Review" as const,
  },
  {
    title: "Microsoft Certified: Azure AI Engineer Associate",
    subtitle: "AI-102 — Microsoft, January 2025",
    description: "Validated expertise in designing and implementing AI solutions on Microsoft Azure.",
  },
  {
    title: "Academic Excellence Award",
    subtitle: "Top 5% of Department, 2024–2025",
    description: "Kongu Engineering College — recognized for outstanding academic performance.",
  },
  {
    title: "Leadership",
    subtitle: "Joint Secretary — Artificial Intelligence Association",
    description: "Kongu Engineering College.",
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Artificial Intelligence & Machine Learning",
  institution: "Kongu Engineering College",
  duration: "2022 – April 2026",
  cgpa: "8.57 / 10",
  coursework: [
    "Software Testing",
    "Database Management",
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Artificial Intelligence",
  ],
};

export const howIWork = [
  {
    title: "Understand",
    description: "Understand business requirements, user expectations, technical constraints, and project objectives before implementation.",
  },
  {
    title: "Design",
    description: "Break problems into maintainable components, define data flows, and choose practical technologies for the solution.",
  },
  {
    title: "Build",
    description: "Implement features with clean code, reusable components, APIs, data validation, and appropriate testing practices.",
  },
  {
    title: "Test & Improve",
    description: "Debug, validate, measure results, and continuously improve reliability, usability, and engineering quality.",
  },
];
