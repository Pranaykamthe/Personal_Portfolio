/* =========================================
   Portfolio Projects Data
   Categories: "ai-fullstack" | "ml-web" | "frontend"
   Leave liveUrl or repoUrl as "" to hide that link.
   ========================================= */
const projects = [
  {
    title: "CareerAI — Resume & Job Matching",
    category: "ai-fullstack",
    categoryLabel: "Full-Stack & AI",
    description:
      "Full-stack resume analysis and job matching web app with ATS scoring, skill gap insights, and AI-assisted mock interviews.",
    highlights: [
      "PDF/DOCX resume uploads parsed for ATS scoring, job matching, and missing-skill feedback.",
      "JWT authentication with separate Candidate and Admin views plus a 6-stage application tracking board.",
      "Timed mock interview workflow powered by Groq API with a built-in backup scorer."
    ],
    tech: ["React.js", "Python", "Django REST", "SQLite", "Groq API"],
    image: "assets/images/project-1.png",
    liveUrl: "",
    repoUrl: "https://github.com/Pranaykamthe/CareerAI" // Verify exact repo URL casing
  },
  {
    title: "Agriculture Portal",
    category: "ml-web",
    categoryLabel: "ML & Web",
    description:
      "Role-based farmer assistance portal with dataset-driven crop, yield, and rainfall predictions, live weather/news APIs, and payments.",
    highlights: [
      "Three role-based portals for Farmers, Customers, and Admins backed by MySQL.",
      "ML prediction and recommendation modules covering crops, yield, rainfall, and fertilizers.",
      "Integrated live Weather Forecast & News APIs alongside Stripe payment support."
    ],
    tech: ["PHP", "Python", "MySQL", "JavaScript", "Machine Learning", "Stripe API"],
    image: "assets/images/project-2.png",
    liveUrl: "",
    repoUrl: "" // Paste your Agriculture Portal GitHub repo URL here
  },
  {
    title: "Personal Portfolio Website",
    category: "frontend",
    categoryLabel: "Frontend",
    description:
      "Responsive bento-grid developer portfolio featuring glassmorphism, spotlight cards, filterable projects, dark/light persistence, and zero build steps.",
    highlights: [
      "Vanilla HTML5, CSS3, and ES6+ architecture cleanly separated into data, UI, and responsive styles.",
      "Interactive project filtering, detail modal, scroll-spy navigation, and click-to-copy email toast.",
      "Accessible dark/light theme persistence and automatic fallbacks for missing media assets."
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    image: "", // Uses a sleek generated gradient card until you add assets/images/project-3.png
    liveUrl: "",
    repoUrl: "https://github.com/Pranaykamthe"
  }
];