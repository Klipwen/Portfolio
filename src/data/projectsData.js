// Every project shown in the "Work" section and in the quick-view modal.
//
// imageKey -> looks for src/assets/projects/project-<imageKey>.png (or jpg/webp).
//             No file yet? A clean placeholder is shown automatically.
// links    -> fill in the real URLs. Empty strings are hidden in the modal.
//             If a project has no links at all, a GitHub profile button is shown instead.

export const PROJECT_FILTERS = ['All', 'Full-Stack', 'Mobile', 'UI/UX', 'AI & Tools'];

export const projects = [
  {
    id: 'presyohan',
    imageKey: 'presyohan',
    title: 'Presyohan',
    year: '2026',
    type: 'Android app and web POS',
    categories: ['Full-Stack', 'Mobile', 'AI & Tools'],
    summary:
      'A retail price-tracking and POS system for Web and Android. AI receipt scanning makes updating prices quick and painless.',
    problem:
      'Small store owners spend a lot of time retyping prices from receipts and price lists, and mistakes pile up fast.',
    challenges: [
      {
        title: 'Reading messy receipts',
        detail:
          'I connected Gemini 2.5 Flash to scan receipts and price lists, then cleaned up the results so the owner only has to confirm them.',
      },
      {
        title: 'Keeping branch data separate',
        detail:
          'Supabase row level security makes sure each store and branch only sees its own records.',
      },
      {
        title: 'One product, two platforms',
        detail:
          'The Android app is built with Kotlin and the web dashboard with React, both talking to the same backend.',
      },
    ],
    stack: ['React', 'Kotlin', 'Gemini 2.5 Flash', 'Supabase'],
    links: { playStore: '', liveDemo: '', github: '' },
  },
  {
    id: 'cipherquest',
    imageKey: 'cipherquest',
    title: 'CipherQuest',
    year: '2026',
    type: 'Cybersecurity learning game',
    categories: ['Full-Stack'],
    summary:
      'A playful learning game where you solve classic ciphers like Caesar, Vigenere and Playfair while running through levels.',
    problem:
      'Cryptography is usually taught with dry diagrams, so students lose interest before the ideas click.',
    challenges: [
      {
        title: 'Turning ciphers into gameplay',
        detail:
          'Each level hides a cipher challenge inside the runner, so solving puzzles is part of moving forward.',
      },
      {
        title: 'Getting the algorithms right',
        detail:
          'I implemented Caesar, Vigenere, Playfair and Rail Fence and tested them against known examples.',
      },
    ],
    stack: ['React', 'JavaScript', 'Game logic'],
    links: { playStore: '', liveDemo: '', github: '' },
  },
  {
    id: 'returnhub',
    imageKey: 'returnhub',
    title: 'ReturnHub',
    year: '2025',
    type: 'Campus lost-and-found portal',
    categories: ['Full-Stack'],
    summary:
      'A lost-and-found portal that helps students report and reclaim items quickly, with photos and status tracking.',
    problem:
      'Lost items on campus end up in random group chats, and owners rarely find them in time.',
    challenges: [
      {
        title: 'One repo, two apps',
        detail:
          'A Spring Boot API and a React (Vite) front end live together in one monorepo with a shared workflow.',
      },
      {
        title: 'Photos and item status',
        detail:
          'Images are stored in Supabase Storage, and every item moves through clear statuses from reported to returned.',
      },
    ],
    stack: ['Java Spring Boot', 'React', 'MySQL', 'Supabase Storage'],
    links: { playStore: '', liveDemo: '', github: '' },
  },
  {
    id: 'wearcycle',
    imageKey: 'wearcycle',
    title: 'WearCycle Hub',
    year: '2026',
    type: 'UI/UX case study',
    categories: ['UI/UX'],
    summary:
      'A sustainable fashion concept with a clickable Figma prototype and a custom neumorphic design system for wardrobe swaps.',
    problem:
      'Fast fashion creates waste, and swapping clothes with other people is awkward without a good place to do it.',
    challenges: [
      {
        title: 'Soft UI that stays readable',
        detail:
          'I tuned the shadows and contrast so the neumorphic style stays easy on the eyes and accessible.',
      },
      {
        title: 'A reusable system',
        detail:
          'Buttons, cards, inputs and states live in a Figma component library so new screens come together fast.',
      },
    ],
    stack: ['Figma', 'Neumorphic UI', 'Prototyping'],
    links: { playStore: '', liveDemo: '', github: '' },
  },
  {
    id: 'senpai',
    imageKey: 'senpai',
    title: "Senpai: Tonight's Watch",
    year: '2026',
    type: 'Anime recommendation chatbot',
    categories: ['AI & Tools'],
    summary:
      'A fun chatbot that helps busy students pick something great to watch based on mood, time and favorite genres.',
    problem:
      'Scrolling through endless lists takes longer than actually watching something.',
    challenges: [
      {
        title: 'Making it feel like a chat',
        detail:
          'A short quiz and a conversational flow narrow things down without feeling like a form.',
      },
    ],
    stack: ['Python', 'Streamlit'],
    links: { playStore: '', liveDemo: '', github: '' },
  },
  {
    id: 'codeit',
    imageKey: 'codeit',
    title: 'Code-IT',
    year: '2026',
    type: 'Browser IDE and QA testing',
    categories: ['AI & Tools'],
    summary:
      'Quality assurance testing and documentation for a browser-based, multi-language code runner.',
    problem:
      'A code runner has to behave the same way across many languages, and bugs hide in the edge cases.',
    challenges: [
      {
        title: 'Testing every language',
        detail:
          'I wrote test case documents that cover input, output and error behavior for each supported language.',
      },
    ],
    stack: ['QA test cases', 'Functional testing'],
    links: { playStore: '', liveDemo: '', github: '' },
  },
];
