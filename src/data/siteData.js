// Personal details, navigation and the smaller content blocks of the page.
// Edit text here instead of digging through components.
// Icon values are names understood by components/common/Icon.jsx.

export const profile = {
  name: 'Gee Caliph Juen',
  monogram: 'GCJ.',
  email: 'caliphjuen2@gmail.com',
  phone: '+639324308387',
  github: 'https://github.com/klipwen',
  linkedin: 'https://www.linkedin.com/in/caliph-juen-5b6946450',
  location: 'Cebu City, Philippines',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
};

// Order matches the order of sections on the page.
export const navLinks = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'compass' },
  { id: 'work', label: 'Work', icon: 'briefcase' },
  { id: 'credentials', label: 'Credentials', icon: 'badge' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
];

export const metrics = [
  { icon: 'smartphone', value: 'Google Play', label: 'Live app: Presyohan' },
  { icon: 'layers', value: '11 Projects', label: 'Built across web and mobile' },
  { icon: 'code', value: 'Full-Stack', label: 'React, Kotlin and Spring Boot' },
  { icon: 'badge', value: 'AWS & IBM', label: 'Certified foundations' },
];

export const aboutFacts = [
  {
    icon: 'graduation',
    label: 'Education',
    value: 'BS Information Technology',
    detail: 'Cebu Institute of Technology – University · 2022 – Present',
  },
  {
    icon: 'briefcase',
    label: 'Open to',
    value: 'Developer & Internship Roles',
    detail: 'Full-Stack Web, Android, UI/UX & QA · Remote or On-site',
  },
  {
    icon: 'pin',
    label: 'Based in',
    value: 'Cebu City, Philippines',
    detail: 'UTC+8 · Ready to collaborate with local or remote teams',
  },
];
