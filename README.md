# Gee Caliph Juen — Personal Portfolio Website

A responsive personal portfolio built with React, Vite, and Pure CSS using a soft neumorphic design system. It showcases my background, technical toolkit, 11 shipped web and mobile projects (including case-study modals), verified credentials, resume preview/download, and an interactive contact section.

## Live Website

- **Live Demo (Vercel):** `<!-- REPLACE_WITH_YOUR_VERCEL_URL -->`
- **Repository:** [https://github.com/Klipwen/Portfolio](https://github.com/Klipwen/Portfolio)

## Key Features

- **Home / Hero Section:** Flippable hanging ID badge with portrait on the front and featured Google Play app (*Presyohan*) on the back, bio, stats bar, and direct CV download/preview modal.
- **Projects Showcase:** 11 real projects with previews, tech stacks, expandable project grid, and detailed case-study modals with live demo and Google Play links.
- **About, Tools & Credentials:** Overview of education, everyday tech stack, development workflow, and AWS/IBM/Cisco/Kaggle certifications.
- **Contact Section:** Interactive contact form (Name, Email, Message) with field validation and an accessible success alert on submission, alongside one-click email copy and social links.
- **Responsive & Smooth Navigation:** Adaptive desktop navbar with gliding active pill, mobile bottom navigation dock, Lenis smooth scrolling, and a subtle scroll-interactive background canvas.

## Technologies Used

- **React 18** (`JSX` modular component architecture)
- **Vite 5** (development server and production bundler)
- **Pure CSS3** (CSS custom properties, Flexbox, CSS Grid, neumorphic dual-shadow elevation)
- **Lenis** (smooth scroll interpolation)
- **Lucide React** (vector icons)
- **Vercel** (production deployment)

## Local Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/Klipwen/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (default: `http://localhost:5173`).

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview the production build locally**
   ```bash
   npm run preview
   ```

## Project Structure

```text
portfolio/
├── public/                 # Static assets (favicon.ico, resume.pdf)
├── src/
│   ├── assets/             # Portrait, project screenshots, tool logos, credentials
│   ├── components/
│   │   ├── common/         # Reusable primitives (NeuButton, NeuCard, NeuWell, Modal, Icon)
│   │   ├── layout/         # Navbar, MobileNav, Footer, StatsBar, ScrollBackground, BackToTop
│   │   ├── modals/         # ProjectModal, ResumeModal
│   │   └── sections/       # Hero, About, ToolsProcess, Projects, Credentials, Contact
│   ├── data/               # Structured content (siteData, projectsData, toolsData, credentialsData)
│   ├── hooks/              # Custom hooks (useSmoothScroll, useActiveSection, useMouseLight, useCopyToClipboard)
│   ├── styles/             # Design tokens (variables.css), primitives (components.css), globals (index.css)
│   ├── utils/              # Asset loaders
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Contact

- **Name:** Gee Caliph Juen
- **Email:** caliphjuen2@gmail.com
- **GitHub:** [github.com/klipwen](https://github.com/klipwen)
- **LinkedIn:** [linkedin.com/in/caliph-juen-5b6946450](https://www.linkedin.com/in/caliph-juen-5b6946450)
