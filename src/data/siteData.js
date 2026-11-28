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
  { id: 'expertise', label: 'Expertise', icon: 'layers' },
  { id: 'work', label: 'Work', icon: 'briefcase' },
  { id: 'credentials', label: 'Credentials', icon: 'badge' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
];

export const metrics = [
  { icon: 'smartphone', value: 'Google Play', label: 'Live app: Presyohan' },
  { icon: 'layers', value: '9+ Projects', label: 'Built across web and mobile' },
  { icon: 'code', value: 'Full-Stack', label: 'React, Kotlin and Spring Boot' },
  { icon: 'badge', value: 'AWS & IBM', label: 'Certified foundations' },
];

// "filter" must match one of PROJECT_FILTERS in projectsData.js
export const expertise = [
  {
    id: 'web',
    icon: 'globe',
    title: 'Web Applications',
    filter: 'Full-Stack',
    description:
      'Responsive, snappy web apps from the front end down to the database. I like my code clean, modular and easy to maintain.',
    stack: ['React', 'Vite', 'Spring Boot', 'MySQL', 'Supabase'],
  },
  {
    id: 'mobile',
    icon: 'smartphone',
    title: 'Android and Mobile',
    filter: 'Mobile',
    description:
      'Native mobile apps that run smoothly. I handle everything from the first layout to testing on real devices and publishing to the Play Store.',
    stack: ['Kotlin', 'Android Studio', 'Google Play Console'],
  },
  {
    id: 'uiux',
    icon: 'palette',
    title: 'UI/UX and Design Systems',
    filter: 'UI/UX',
    description:
      'Interfaces that feel natural to use. I build design systems and clickable Figma prototypes, and I enjoy tactile styles like neumorphism.',
    stack: ['Figma', 'Wireframing', 'Design systems'],
  },
  {
    id: 'backend',
    icon: 'cpu',
    title: 'APIs and Smart Features',
    filter: 'AI & Tools',
    description:
      'Practical backends connected to helpful services, like AI document scanning or secure sign-in for real users.',
    stack: ['Gemini API', 'Supabase RLS', 'REST', 'Python'],
  },
];
