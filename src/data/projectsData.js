// Every project shown in the "Work" section and in the quick-view modal.
//
// imageKey      -> looks for src/assets/projects/project-<imageKey>.(png|jpg|jpeg|webp)
// imagePosition -> optional CSS object-position to keep the focal point centered in cards
// links         -> playStore, liveDemo, or prototype URLs. Omit/leave empty for no link button.

export const PROJECT_FILTERS = ['All', 'Full-Stack', 'Mobile', 'UI/UX', 'AI & Tools'];

export const projects = [
  {
    id: 'presyohan',
    imageKey: 'presyohan',
    imagePosition: 'center',
    title: 'Presyohan',
    year: '2026',
    type: 'Android POS & price tracker · Google Play',
    categories: ['Mobile', 'AI & Tools'],
    summary:
      'A native Android retail price-tracking and POS app published on Google Play. AI receipt scanning makes updating store prices quick and painless.',
    problem:
      'Small store owners spend a lot of time retyping prices from paper receipts and price lists, and mistakes pile up fast during busy hours.',
    challenges: [
      {
        title: 'Reading messy receipts on mobile',
        detail:
          'Connected Gemini 2.5 Flash so store owners can snap a receipt or price list and simply confirm the extracted items and prices.',
      },
      {
        title: 'Keeping branch data separate',
        detail:
          'Supabase row level security ensures every store and branch only sees and edits its own pricing records.',
      },
      {
        title: 'Shipping to Google Play',
        detail:
          'Built natively in Kotlin, tested on real Android devices and published live on Google Play Console.',
      },
    ],
    stack: ['Kotlin', 'Android Studio', 'Gemini 2.5 Flash', 'Supabase'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.presyohan.app',
    },
  },
  {
    id: 'presyohan-web',
    imageKey: 'presyohan-web',
    imagePosition: '50% 40%',
    title: 'Presyohan Web',
    year: '2026',
    type: 'Web price management platform',
    categories: ['Full-Stack', 'AI & Tools'],
    summary:
      'The web companion to Presyohan for managing store price lists, syncing branches and keeping staff aligned from any browser.',
    problem:
      'Store managers also need a desktop-friendly workspace to review large price lists, onboard staff and keep pricing consistent across branches.',
    challenges: [
      {
        title: 'Real-time sync with the Android app',
        detail:
          'Shares the same Supabase backend and row-level security policies so price edits on the web show up immediately on mobile devices.',
      },
      {
        title: 'Fast catalog and staff management',
        detail:
          'Built with React to make searching items, updating categories and managing multiple store locations smooth on larger screens.',
      },
    ],
    stack: ['React', 'Supabase', 'Gemini 2.5 Flash', 'Web App'],
    links: {
      liveDemo: 'https://presyohan.onrender.com/',
    },
  },
  {
    id: 'cipherquest',
    imageKey: 'cipherquest',
    imagePosition: '22% 50%',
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
    links: {
      liveDemo: 'https://citu.cipherquest.workers.dev/',
    },
  },
  {
    id: 'wearcycle',
    imageKey: 'wearcycle',
    imagePosition: '50% 0%',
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
    links: {
      prototype:
        'https://www.figma.com/proto/DwjN3nq2X4VwTIgoWdN31Z/Freelance---WearCycle-Hub?t=shHmTrgfjGLGxmJi-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&node-id=2005-3289',
    },
  },
  {
    id: 'senpai',
    imageKey: 'senpai',
    imagePosition: '72% 25%',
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
    links: {
      liveDemo: 'https://senpai-tonights-watch.streamlit.app/',
    },
  },
  {
    id: 'bus-reservation',
    imageKey: 'bus-reservation',
    imagePosition: '50% 15%',
    title: 'Bus Seat Reservation',
    year: '2026',
    type: 'ServiceNow scoped application',
    categories: ['Full-Stack'],
    summary:
      'An online bus seat reservation system built on ServiceNow with a passenger portal, staff workflows, automated emails and admin reports.',
    problem:
      'Booking bus seats by hand is slow, double-bookings happen easily, and staff have a hard time tracking schedules and approvals across buses.',
    challenges: [
      {
        title: 'Role-based access for four user tiers',
        detail:
          'Separated public Guests and logged-in Patrons on the Service Portal from Operators and Admins managing records, users and monthly reports on the Platform.',
      },
      {
        title: 'Automated fare and booking rules',
        detail:
          'Built four custom tables and business rules enforcing 40-seat availability, aircon pricing, 10% patron discounts, daily/weekly schedules and 30-to-60-minute change or cancel windows.',
      },
      {
        title: 'Event-driven email alerts',
        detail:
          'Configured automatic email notifications that alert operators on new or updated bookings and email passengers with operators CCd whenever bus details change.',
      },
    ],
    stack: ['ServiceNow', 'Service Portal', 'Business Rules', 'Automated Emails'],
    links: {},
  },
  {
    id: 'cebu-fitness-hub',
    imageKey: 'cebu-fitness-hub',
    imagePosition: '50% 25%',
    title: 'Cebu Fitness Hub',
    year: '2025',
    type: 'Gym management web app',
    categories: ['Full-Stack'],
    summary:
      'A responsive gym management web application with modal-based sign-in flows and dedicated portals for members and staff.',
    problem:
      'Local gyms often rely on walk-in signups and paper logs, making membership inquiries and daily management slow for staff and members.',
    challenges: [
      {
        title: 'Role-specific portals',
        detail:
          'Structured separate dashboards and flows so gym members and staff each see only the controls relevant to them.',
      },
      {
        title: 'Smooth modal authentication',
        detail:
          'Built modal-based login and registration flows that keep visitors in context across desktop and mobile screens.',
      },
    ],
    stack: ['React', 'JavaScript', 'CSS3', 'Responsive UI'],
    links: {
      liveDemo: 'https://cebu-fitness-hub.onrender.com/',
    },
  },
  {
    id: 'returnhub',
    imageKey: 'returnhub',
    imagePosition: '50% 45%',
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
    links: {},
  },
  {
    id: 'codeit',
    imageKey: 'codeit',
    imagePosition: '50% 45%',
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
    links: {},
  },
  {
    id: 'imdc',
    imageKey: 'imdc',
    imagePosition: '50% 50%',
    title: 'InMaDe Center (IMDC)',
    year: '2025',
    type: 'Resource management portal · PM & BA',
    categories: ['Full-Stack'],
    summary:
      'An institutional instructional materials portal built in an Agile/Scrum setup, where I mapped workflows, functional specs and sprint delivery.',
    problem:
      'Coordinating instructional materials and student requests across departments gets scattered without a central portal and clear specs.',
    challenges: [
      {
        title: 'Mapping clear system workflows',
        detail:
          'Translated academic requirements into clear user flows and functional documentation so the dev team could build with fewer blockers.',
      },
      {
        title: 'Agile sprint coordination',
        detail:
          'Helped organize sprint goals, reviews and handoffs from initial requirements through live deployment.',
      },
    ],
    stack: ['Agile / Scrum', 'Functional Specs', 'System Workflows'],
    links: {
      liveDemo: 'https://csit327-g3-inmade-center.onrender.com/',
    },
  },
  {
    id: 'online-grocery',
    imageKey: 'online-grocery',
    imagePosition: '50% 0%',
    title: 'Online Grocery E-Commerce',
    year: '2025',
    type: 'Full-stack e-commerce platform',
    categories: ['Full-Stack'],
    summary:
      'A full-stack grocery storefront and admin system covering catalog management, shopping cart flows, delivery assignment and sales analytics.',
    problem:
      'Neighborhood grocery stores need both an approachable shopping storefront for customers and organized backend tools for stock and deliveries.',
    challenges: [
      {
        title: 'Backend catalog and delivery tools',
        detail:
          'Engineered Spring Boot and MySQL workflows for product updates, order fulfillment, delivery assignment and sales tracking.',
      },
      {
        title: 'From Figma to working storefront',
        detail:
          'Turned custom Figma layouts into a responsive React storefront with category browsing, product cards and cart controls.',
      },
    ],
    stack: ['Java Spring Boot', 'React', 'MySQL', 'Figma'],
    links: {},
  },
];
