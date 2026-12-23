# Personal Developer Portfolio

A responsive, single-page developer portfolio built with vanilla **HTML5**, **CSS3**, and **JavaScript**—with zero frameworks and no build step. It showcases my background, education, internship experience, certifications, skills, and featured projects in a dark-first glassmorphic layout.

> **Live Demo:** [https://personalportfolio-pi-jade.vercel.app](https://personalportfolio-pi-jade.vercel.app)

---

## About

I'm **Pranay Kamthe**, an MCA graduate in Data Science based in Pune, India. I enjoy building full-stack web applications, validating datasets in Python, integrating modern APIs, and writing clean, maintainable documentation.

---

## Features

- **Dark-First Glassmorphic UI:** Deep slate/obsidian backdrop with subtle dot-grid texture, ambient indigo/cyan glow, frosted glass cards, and `Space Grotesk` + `Inter` + `JetBrains Mono` typography.
- **Persistent Theme Toggle:** Switches cleanly between dark (default) and light modes with preference saved in `localStorage` (`portfolio-theme`).
- **Interactive Navigation:** Floating glass navbar, scroll progress bar, active section scroll-spy, and a keyboard-accessible mobile menu drawer.
- **Split Hero Section:** Pulsing availability pill, animated role typewriter (respects `prefers-reduced-motion`), profile deck with a clean `PK` monogram and `developer.json` preview card, and highlight stats strip.
- **Bento Credentials & Experience:** Structured cards for bio, languages, MIT-ADT MCA & G.H. Raisoni BCA education, Coding Jr internship timeline, and top 5 certifications.
- **Spotlight & Reveal Animations:** Cursor-following radial glow on cards and `IntersectionObserver` scroll reveals.
- **Dynamic, Filterable Projects:** Cards load from `js/projects-data.js` with category filters (**All**, **Full-Stack / AI**, **ML & Web**, **Frontend**), graceful fallback banners when screenshots are absent, and an accessible **Details Modal**.
- **Contact Utilities:** One-click **Copy Email** buttons with toast feedback and client-side contact form validation (ready for a static form endpoint like Formspree or Web3Forms).
- **Graceful Link Handling:** Automatically hides blank project links so visitors avoid dead links.

---

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** CSS3 (Custom Properties, Flexbox, CSS Grid, Media Queries, Backdrop Filters)
- **Interactivity:** Vanilla JavaScript (ES6+, DOM APIs, `IntersectionObserver`, Clipboard API, `localStorage`)
- **Fonts:** Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`) with system fallbacks
- **Icons:** Inline SVGs (zero external icon library required)

---

## Project Structure

```text
Personal_Portfolio/
├── index.html              # Single entry point containing all page sections
├── css/
│   ├── style.css           # Design tokens (dark/light), layout, glass cards & modal
│   └── responsive.css      # Breakpoints (<=1024px, <=768px, <=480px) & reduced motion
├── js/
│   ├── projects-data.js    # Single source of truth for project cards & modal data
│   └── main.js             # Theme toggle, filters, modal, reveals & form handling
├── assets/
│   ├── images/
│   │   ├── project-1.png   # CareerAI screenshot (16:10 recommended)
│   │   └── project-2.png   # Agriculture Portal screenshot (16:10 recommended)
│   ├── icons/
│   │   └── favicon.ico     # Browser tab icon
│   └── docs/
│       └── resume.pdf      # Linked to the "Download Resume" button
└── README.md
```

---

## Featured Projects

| Project | Category | Tech Stack |
| --- | --- | --- |
| **CareerAI — Resume & Job Matching** | Full-Stack / AI | React.js, Python, Django REST, SQLite, Groq API, JWT |
| **Agriculture Portal (Farmer's Assistance)** | ML & Web | PHP, Python, MySQL, JavaScript, ML (Decision Tree & Random Forest), Stripe API |
| **Personal Developer Portfolio** | Frontend | HTML5, CSS3, JavaScript, Responsive UI |

---

## Getting Started Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/Pranaykamthe/Personal_Portfolio.git](https://github.com/Pranaykamthe/Personal_Portfolio.git)
   cd Personal_Portfolio
   ```
2. Open the folder in **VS Code**.
3. Run `index.html` using the **Live Server** extension (recommended for smooth local testing) or open `index.html` directly in a browser.

---

## Customization

### 1. Add or Edit Projects
Edit `js/projects-data.js`—no HTML changes are needed. Supported `category` values are `"fullstack"`, `"ml"`, and `"frontend"`. Leave `image`, `liveUrl`, or `repoUrl` as `""` to use built-in fallbacks:

```js
{
  title: "Project Name",
  category: "fullstack", // "fullstack" | "ml" | "frontend"
  categoryLabel: "Full-Stack / AI",
  description: "Short one-to-two sentence summary.",
  highlights: [
    "Key feature or outcome one.",
    "Key feature or outcome two."
  ],
  tech: ["React.js", "Python", "SQL"],
  image: "assets/images/project-1.png",
  placeholderTag: "Project",
  liveUrl: "",
  repoUrl: "[https://github.com/Pranaykamthe/your-repo](https://github.com/Pranaykamthe/your-repo)"
}
```

### 2. Swap Assets
Keep all filenames **lowercase** so paths stay consistent on case-sensitive Linux hosts like Vercel:
- `assets/images/project-*.png` — Landscape (`16:10`, ~1280×800 px) screenshots.
- `assets/icons/favicon.ico` — Tab icon (`32×32` or `48×48` px).
- `assets/docs/resume.pdf` — Resume linked to the hero download button.

### 3. Enable Live Contact Form Delivery
By default, the contact form validates inputs in demo mode. To receive real emails without a backend, add an `action` endpoint from a static form service (such as Formspree or Web3Forms) to `<form id="contact-form">` in `index.html`:

```html
<form id="contact-form" action="[https://formspree.io/f/YOUR_FORM_ID](https://formspree.io/f/YOUR_FORM_ID)" class="contact-form glass-card spotlight-card" novalidate>
```

---

## Deployment (Vercel)

This project is deployed on **Vercel** directly from GitHub (`Pranaykamthe/Personal_Portfolio`, `main` branch):
- **Framework Preset:** `Other`
- **Root Directory:** `./`
- **Build Command / Output Directory:** *(left blank — static HTML/CSS/JS with no build step)*
- **Live URL:** [https://personalportfolio-pi-jade.vercel.app](https://personalportfolio-pi-jade.vercel.app)

Every push to `main` typically triggers an automatic production redeploy within a minute.

---

## Contact

- **Portfolio:** [personalportfolio-pi-jade.vercel.app](https://personalportfolio-pi-jade.vercel.app)
- **Email:** [pranaykamthe512@gmail.com](mailto:pranaykamthe512@gmail.com)
- **GitHub:** [github.com/Pranaykamthe](https://github.com/Pranaykamthe)
- **LinkedIn:** [linkedin.com/in/pranaykamthe](https://www.linkedin.com/in/pranaykamthe/)
- **Location:** Pune, Maharashtra, India