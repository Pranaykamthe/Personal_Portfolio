/* =========================================
   Portfolio Projects Data
   Add, edit, or reorder projects here.
   Leave liveUrl, repoUrl, or image as "" to use graceful fallbacks.
   category values: "fullstack" | "ml" | "frontend"
   ========================================= */
const projects = [
  {
    title: "CareerAI — Resume & Job Matching",
    category: "fullstack",
    categoryLabel: "Full-Stack / AI",
    description:
      "Resume analysis and job matching platform with ATS scoring, missing-skill detection, JWT dashboards, and a timed mock interview workflow.",
    highlights: [
      "Upload PDF/DOCX resumes to calculate ATS scores, match relevant jobs, and surface missing skills.",
      "Implemented JWT authentication with separate Candidate and Admin views plus a 6-stage application tracking board.",
      "Integrated a timed mock interview flow powered by Groq API with a built-in backup scorer."
    ],
    tech: ["React.js", "Python", "Django REST", "SQLite", "Groq API", "JWT"],
    image: "assets/images/project-1.png",
    placeholderTag: "CareerAI",
    liveUrl: "", // Paste deployed URL if hosted
    repoUrl: "https://github.com/Pranaykamthe/CareerAI"
  },
  {
    title: "Agriculture Portal (Farmer's Assistance)",
    category: "ml",
    categoryLabel: "ML & Web",
    description:
      "Role-based portal for farmers, customers, and admins combining crop/yield/rainfall prediction, live weather & news APIs, and Stripe payments.",
    highlights: [
      "Built three role-based portals (Farmer, Customer, Admin) backed by MySQL.",
      "Added dataset-driven crop, yield, and rainfall prediction plus crop and fertilizer recommendation modules (Decision Tree & Random Forest).",
      "Integrated Weather Forecast API, News API, and Stripe payment processing."
    ],
    tech: ["PHP", "Python", "MySQL", "JavaScript", "ML", "Stripe API"],
    image: "assets/images/project-2.png",
    placeholderTag: "Agri Portal",
    liveUrl: "", // Local PHP project — intentionally blank
    repoUrl: "" // Paste exact GitHub repo URL when ready
  },
  {
    title: "Personal Developer Portfolio",
    category: "frontend",
    categoryLabel: "Frontend",
    description:
      "Responsive single-page portfolio built with zero frameworks—featuring glassmorphism, spotlight cards, category filtering, modals, and theme persistence.",
    highlights: [
      "Data-driven card rendering from js/projects-data.js so adding projects requires zero HTML edits.",
      "Dark/light theme toggle persisted in localStorage with keyboard-accessible mobile nav and details modal.",
      "Built with semantic HTML5, modern CSS custom properties, Grid/Flexbox, and IntersectionObserver reveals."
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    image: "", // Renders styled code banner automatically until you add project-3.png
    placeholderTag: "<Portfolio />",
    liveUrl: "https://personalportfolio-pi-jade.vercel.app",
    repoUrl: "https://github.com/Pranaykamthe/Personal_Portfolio"
  }
];