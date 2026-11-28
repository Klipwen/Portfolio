// Certificates and credentials shown in the "Credentials" section.
//
// featuredCredentials -> shown as image cards on the left.
//   imageKey -> looks for src/assets/credentials/credential-<imageKey>.(png|jpg|jpeg|webp)
// otherCredentials    -> shown as a clean grouped list on the right (no images).

export const featuredCredentials = [
  {
    id: 'aws-cloud',
    imageKey: 'aws-cloud',
    category: 'Cloud',
    title: 'AWS Academy Cloud Foundations',
    issuer: 'Amazon Web Services',
    date: 'Oct 2026',
  },
  {
    id: 'ibm-cybersecurity',
    imageKey: 'ibm-cybersecurity',
    category: 'Cybersecurity',
    title: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Oct 2026',
  },
  {
    id: 'ibm-ai',
    imageKey: 'ibm-ai',
    category: 'Artificial Intelligence',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Aug 2026',
  },
  {
    id: 'kaggle-sql',
    imageKey: 'kaggle-sql',
    category: 'Data',
    title: 'Advanced SQL',
    issuer: 'Kaggle',
    date: 'Mar 2026',
  },
  {
    id: 'cisco-packet-tracer',
    imageKey: 'cisco',
    category: 'Networking',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    date: 'Aug 2025',
  },
];

export const otherCredentials = [
  {
    category: 'Cloud',
    items: [
      { title: 'AWS Academy Generative AI Foundations', issuer: 'Amazon Web Services', date: 'Nov 2026' },
    ],
  },
  {
    category: 'Artificial Intelligence',
    items: [
      { title: 'Your Future in AI: The Job Landscape', issuer: 'IBM SkillsBuild', date: 'Aug 2026' },
      { title: 'AI Ethics', issuer: 'IBM SkillsBuild', date: 'Aug 2026' },
      { title: 'Hour of AI: Mix & Move with AI', issuer: 'Code.org', date: 'Nov 2026' },
    ],
  },
  {
    category: 'IT Fundamentals',
    items: [
      { title: 'Information Technology Fundamentals', issuer: 'IBM SkillsBuild', date: 'Jul 2026' },
    ],
  },
  {
    category: 'Programming and Data',
    items: [
      { title: 'Python', issuer: 'Kaggle', date: 'Feb 2026' },
      { title: 'Intro to SQL', issuer: 'Kaggle', date: 'Feb 2026' },
      { title: 'Pandas', issuer: 'Kaggle', date: 'Apr 2026' },
      { title: 'Data Cleaning', issuer: 'Kaggle', date: 'Apr 2026' },
      { title: 'C Programming 1', issuer: 'CodeChum', date: 'May 2023' },
    ],
  },
  {
    category: 'Design',
    items: [{ title: 'Graphic Design Essentials', issuer: 'Canva', date: '2024' }],
  },
];

export const credentialsTotal =
  featuredCredentials.length + otherCredentials.reduce((sum, group) => sum + group.items.length, 0);

export const otherCredentialsCount = credentialsTotal - featuredCredentials.length;
